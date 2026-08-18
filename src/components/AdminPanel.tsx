import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../hooks/useAuth';
import { AdminPanelTab, Property, PropertyDocument } from '../types';
import { AgentVerificationsTab } from './AgentVerificationsTab';
import { AdminLoginView } from './AdminLoginView';
import { PropertyDocumentViewerModal } from './PropertyDocumentViewerModal';
import emptyQueueIllustration from '../assets/images/empty_approval_queue_1787055924581.jpg';
import {
  ShieldCheck,
  Building2,
  FileCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  User,
  Users,
  Search,
  Filter,
  Eye,
  Camera,
  Layers,
  ChevronRight,
  TrendingUp,
  Sparkles,
  FileText,
  DollarSign,
  MapPin,
  RefreshCw,
  PlusCircle,
  Award,
  Check,
  X,
  ExternalLink,
  LogOut,
  ShieldAlert,
  Lock,
  ArrowRight
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    properties,
    allUsers,
    adminUser,
    adminPanelTab,
    setAdminPanelTab,
    approveProperty,
    rejectProperty,
    verifyPropertyDocument,
    requestDocumentRevision,
    simulatePendingListingSubmission,
    openPropertyDetail,
    navigateTo,
    pendingCredentialsCount,
    agentCredentials,
    grantAgentVerifiedBadge,
    revokeAgentVerifiedBadge,
    t
  } = useApp();

  const {
    currentUser,
    isAdmin,
    isAdminLoggedIn,
    canAccessAdmin,
    logoutAdmin,
    handleSmartEmailLogin
  } = useAuth();

  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [approvalFilter, setApprovalFilter] = useState<'all' | 'pending_review' | 'approved' | 'rejected'>('pending_review');
  const [docSearchQuery, setDocSearchQuery] = useState('');
  const [docTypeFilter, setDocTypeFilter] = useState<string>('all');
  const [rejectReasonInput, setRejectReasonInput] = useState('');
  const [revisionNoteInput, setRevisionNoteInput] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [showRevisionForm, setShowRevisionForm] = useState(false);
  const [inspectingDoc, setInspectingDoc] = useState<{ property: Property; doc: PropertyDocument } | null>(null);

  // 1. Strict Gate: If Admin is not logged in, render the secure Admin Login Gate
  if (!isAdminLoggedIn) {
    return <AdminLoginView />;
  }

  // 2. Strict Gate: If active user is not recognized as admin by email or role, block access
  if (!isAdmin) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-[#0d0d0d] border border-red-500/30 rounded-3xl p-8 text-center shadow-2xl space-y-6 animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/10 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="w-16 h-16 mx-auto rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 shadow-lg">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-red-400 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">
              Access Restricted
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#f5f5f5]">
              Executive Clearance Required
            </h2>
            <p className="text-xs text-[#888888] max-w-sm mx-auto leading-relaxed">
              Your account (<strong className="text-[#f0f0f0]">{currentUser.email}</strong>) does not have executive administrative permissions to view title deeds, compliance logs, or pending approval queues.
            </p>
          </div>

          <div className="bg-[#141414] p-4 rounded-2xl border border-[#222] text-left text-xs space-y-2">
            <div className="flex justify-between text-[#888]">
              <span>Active User:</span>
              <span className="text-[#eee] font-medium">{currentUser.name}</span>
            </div>
            <div className="flex justify-between text-[#888]">
              <span>Assigned Role:</span>
              <span className="text-blue-400 uppercase font-mono text-[11px] font-bold">{currentUser.role}</span>
            </div>
            <div className="flex justify-between text-[#888]">
              <span>Designated Admin Email:</span>
              <span className="text-[#d4af37] font-mono text-[11px]">ucheodiaka@gmail.com</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={() => handleSmartEmailLogin('ucheodiaka@gmail.com')}
              className="w-full sm:w-1/2 py-3 bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-bold text-xs rounded-xl shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-2 hover:opacity-95 transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Sign In as Admin</span>
            </button>
            <button
              onClick={() => navigateTo('user_dashboard', 'overview')}
              className="w-full sm:w-1/2 py-3 bg-[#181818] hover:bg-[#222] text-[#e0e0e0] font-semibold text-xs rounded-xl border border-[#333] flex items-center justify-center gap-2 transition-colors"
            >
              <span>Back to Resident Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Filtered properties for approval queue
  const filteredListings = properties.filter(p => {
    if (approvalFilter === 'all') return true;
    if (approvalFilter === 'pending_review') return p.approvalStatus === 'pending_review';
    if (approvalFilter === 'approved') return p.approvalStatus === 'approved' || (!p.approvalStatus && p.status === 'available');
    if (approvalFilter === 'rejected') return p.approvalStatus === 'rejected';
    return true;
  });

  const selectedProperty = properties.find(p => p.id === selectedPropertyId) || filteredListings[0];

  // Global documents list across all properties
  const allDocuments: { property: Property; doc: PropertyDocument }[] = [];
  properties.forEach(p => {
    if (p.documents) {
      p.documents.forEach(d => {
        allDocuments.push({ property: p, doc: d });
      });
    }
  });

  const filteredDocs = allDocuments.filter(item => {
    const matchQuery = item.doc.name.toLowerCase().includes(docSearchQuery.toLowerCase()) ||
      item.property.title.toLowerCase().includes(docSearchQuery.toLowerCase());
    const matchType = docTypeFilter === 'all' || item.doc.type === docTypeFilter;
    return matchQuery && matchType;
  });

  // Calculate high-level platform stats
  const totalVolume = properties.reduce((acc, p) => acc + (p.price || 0), 0);
  const pendingCount = properties.filter(p => p.approvalStatus === 'pending_review').length;
  const approvedCount = properties.filter(p => p.approvalStatus === 'approved' || (!p.approvalStatus && p.status === 'available')).length;
  const rejectedCount = properties.filter(p => p.approvalStatus === 'rejected').length;
  const totalDocsCount = allDocuments.length;
  const verifiedDocsCount = allDocuments.filter(d => d.doc.verified).length;

  const handleApprove = (propId: string) => {
    approveProperty(propId, 'Passed multi-angle inspection and legal title deed clearance.');
    setShowRejectForm(false);
    setShowRevisionForm(false);
  };

  const handleReject = (propId: string) => {
    if (!rejectReasonInput.trim()) return;
    rejectProperty(propId, rejectReasonInput.trim());
    setRejectReasonInput('');
    setShowRejectForm(false);
  };

  const handleRequestRevision = (propId: string) => {
    if (!revisionNoteInput.trim()) return;
    requestDocumentRevision(propId, revisionNoteInput.trim());
    setRevisionNoteInput('');
    setShowRevisionForm(false);
  };

  const tabs: { id: AdminPanelTab; label: string; icon: any; badge?: number }[] = [
    { id: 'analytics', label: 'Platform Analytics & KPIs', icon: TrendingUp },
    { id: 'approvals', label: 'Listing Verification Queue', icon: ShieldCheck, badge: pendingCount },
    { id: 'verifications', label: 'Agent Credentials & Badges', icon: Award, badge: pendingCredentialsCount },
    { id: 'documents', label: 'Certified Legal Deeds Repository', icon: FileCheck, badge: totalDocsCount },
    { id: 'users', label: 'Users & Agent Directory', icon: Users, badge: allUsers.length },
    { id: 'logs', label: 'System Audit Stream', icon: Clock }
  ];

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 1. ADMIN TOP BAR & COMPLIANCE HEADER */}
      <div className="p-6 sm:p-8 bg-[#0d0d0d] rounded-3xl border border-[#d4af37]/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#8c7320] flex items-center justify-center text-black shadow-lg shadow-[#d4af37]/20">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#f5f5f5]">
                  EstateHaven Executive Admin Portal
                </h1>
                <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold rounded-lg uppercase">
                  Live Compliance System
                </span>
              </div>
              <p className="text-xs text-[#888888] mt-0.5">
                Logged in as <strong className="text-[#f0f0f0]">{adminUser.name} ({adminUser.email})</strong> • Executive Administrator & Chief Governance Officer
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={simulatePendingListingSubmission}
              className="px-4 py-2 bg-[#1c1c1c] hover:bg-[#282828] text-[#d4af37] text-xs font-bold rounded-xl border border-[#d4af37]/40 flex items-center gap-1.5 transition-all shadow-md"
            >
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
              <span>Simulate New Agent Submission</span>
            </button>

            <button
              onClick={() => navigateTo('explore')}
              className="px-4 py-2 bg-[#252525] hover:bg-[#303030] text-[#e0e0e0] text-xs font-semibold rounded-xl border border-[#3a3a3a] transition-colors"
            >
              Public Marketplace
            </button>

            <button
              onClick={logoutAdmin}
              className="px-3.5 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-bold rounded-xl border border-red-500/30 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Sign out of Admin Portal"
            >
              <LogOut className="w-4 h-4" />
              <span>Admin Log Out</span>
            </button>
          </div>

        </div>
      </div>

      {/* 2. ADMIN TAB BAR */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#1c1c1c] scrollbar-none">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = adminPanelTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setAdminPanelTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[#d4af37] text-black shadow-md'
                  : 'bg-[#0e0e0e] text-[#888888] hover:text-[#e0e0e0] hover:bg-[#161616] border border-[#1f1f1f]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                  isActive ? 'bg-black text-[#d4af37]' : 'bg-[#222] text-[#d4af37]'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 3. TAB CONTENT */}

      {/* PLATFORM ANALYTICS TAB */}
      {adminPanelTab === 'analytics' && (
        <div className="space-y-8">
          
          {/* Executive KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            
            <div className="p-4 bg-[#0d0d0d] rounded-2xl border border-[#1c1c1c] space-y-1">
              <span className="text-[11px] font-semibold text-[#888]">Portfolio Value</span>
              <span className="text-xl font-serif font-bold text-[#d4af37] block">
                ₦{(totalVolume / 1000000000).toFixed(2)}B
              </span>
              <span className="text-[10px] text-[#666]">Total GMV</span>
            </div>

            <div className="p-4 bg-[#0d0d0d] rounded-2xl border border-[#1c1c1c] space-y-1">
              <span className="text-[11px] font-semibold text-[#888]">Pending Queue</span>
              <span className="text-xl font-serif font-bold text-amber-400 block">
                {pendingCount}
              </span>
              <span className="text-[10px] text-[#666]">Awaiting review</span>
            </div>

            <div className="p-4 bg-[#0d0d0d] rounded-2xl border border-[#1c1c1c] space-y-1">
              <span className="text-[11px] font-semibold text-[#888]">Live Listings</span>
              <span className="text-xl font-serif font-bold text-emerald-400 block">
                {approvedCount}
              </span>
              <span className="text-[10px] text-[#666]">Publicly discoverable</span>
            </div>

            <div className="p-4 bg-[#0d0d0d] rounded-2xl border border-[#1c1c1c] space-y-1">
              <span className="text-[11px] font-semibold text-[#888]">Title Deeds Audited</span>
              <span className="text-xl font-serif font-bold text-[#f0f0f0] block">
                {totalDocsCount}
              </span>
              <span className="text-[10px] text-emerald-400">{verifiedDocsCount} certified</span>
            </div>

            <div className="p-4 bg-[#0d0d0d] rounded-2xl border border-[#1c1c1c] space-y-1">
              <span className="text-[11px] font-semibold text-[#888]">Certified Agents</span>
              <span className="text-xl font-serif font-bold text-indigo-400 block">
                {allUsers.filter(u => u.role === 'agent').length}
              </span>
              <span className="text-[10px] text-[#666]">Licensed partners</span>
            </div>

            <div className="p-4 bg-[#0d0d0d] rounded-2xl border border-[#1c1c1c] space-y-1">
              <span className="text-[11px] font-semibold text-[#888]">Title Accuracy</span>
              <span className="text-xl font-serif font-bold text-[#d4af37] block">
                99.8%
              </span>
              <span className="text-[10px] text-[#666]">Fraud prevention</span>
            </div>

          </div>

          {/* Breakdown Grids */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Approval Status Distribution */}
            <div className="p-6 bg-[#0d0d0d] rounded-3xl border border-[#1c1c1c] space-y-4">
              <h3 className="text-sm font-bold text-[#f0f0f0] uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#d4af37]" /> Listing Approvals & Verification Health
              </h3>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#888]">Approved & Published Listings</span>
                    <strong className="text-emerald-400">{approvedCount} ({Math.round((approvedCount / properties.length) * 100)}%)</strong>
                  </div>
                  <div className="w-full h-2 bg-[#181818] rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(approvedCount / properties.length) * 100}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#888]">Pending Compliance Verification</span>
                    <strong className="text-amber-400">{pendingCount} ({Math.round((pendingCount / properties.length) * 100)}%)</strong>
                  </div>
                  <div className="w-full h-2 bg-[#181818] rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(pendingCount / properties.length) * 100}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#888]">Rejected (Needs Revision)</span>
                    <strong className="text-red-400">{rejectedCount} ({Math.round((rejectedCount / properties.length) * 100)}%)</strong>
                  </div>
                  <div className="w-full h-2 bg-[#181818] rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full" style={{ width: `${(rejectedCount / properties.length) * 100}%` }} />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#1a1a1a] flex justify-between items-center">
                <span className="text-xs text-[#888]">Review backlog response time: &lt; 2 hours</span>
                <button
                  onClick={() => setAdminPanelTab('approvals')}
                  className="text-xs font-bold text-[#d4af37] hover:underline"
                >
                  Go to Inspection Queue →
                </button>
              </div>
            </div>

            {/* Geographic Cluster Breakdown */}
            <div className="p-6 bg-[#0d0d0d] rounded-3xl border border-[#1c1c1c] space-y-4">
              <h3 className="text-sm font-bold text-[#f0f0f0] uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#d4af37]" /> Prime Geographic Asset Concentration
              </h3>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-[#141414] rounded-2xl border border-[#222]">
                  <span className="text-[#888] block">Lagos (Ikoyi & Lekki)</span>
                  <span className="text-base font-serif font-bold text-[#f0f0f0]">₦84.5B</span>
                  <span className="text-[10px] text-emerald-400">18 verified estates</span>
                </div>

                <div className="p-3 bg-[#141414] rounded-2xl border border-[#222]">
                  <span className="text-[#888] block">Eko Atlantic City</span>
                  <span className="text-base font-serif font-bold text-[#f0f0f0]">₦38.2B</span>
                  <span className="text-[10px] text-emerald-400">6 highrise towers</span>
                </div>

                <div className="p-3 bg-[#141414] rounded-2xl border border-[#222]">
                  <span className="text-[#888] block">Abuja (Maitama/Guzape)</span>
                  <span className="text-base font-serif font-bold text-[#f0f0f0]">₦22.1B</span>
                  <span className="text-[10px] text-emerald-400">5 luxury mansions</span>
                </div>

                <div className="p-3 bg-[#141414] rounded-2xl border border-[#222]">
                  <span className="text-[#888] block">Global / Coastal Portfolios</span>
                  <span className="text-base font-serif font-bold text-[#f0f0f0]">₦1.0B+</span>
                  <span className="text-[10px] text-emerald-400">Miami & London partners</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#1a1a1a] flex justify-between items-center">
                <span className="text-xs text-[#888]">100% titles verified with State Land Registries</span>
                <button
                  onClick={() => setAdminPanelTab('documents')}
                  className="text-xs font-bold text-[#d4af37] hover:underline"
                >
                  Audit Deeds Repository →
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* LISTING VERIFICATION QUEUE (APPROVALS) TAB */}
      {adminPanelTab === 'approvals' && (
        <div className="space-y-6">
          
          {/* Header Controls & Filter Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
                Listing Compliance & Verification Queue
              </h2>
              <p className="text-xs text-[#888]">Audit attached land titles (C of O, survey plans) and 4K room photos before public release.</p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 bg-[#121212] p-1 rounded-2xl border border-[#222]">
              <button
                onClick={() => setApprovalFilter('pending_review')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  approvalFilter === 'pending_review'
                    ? 'bg-[#d4af37] text-black shadow-sm'
                    : 'text-[#888] hover:text-[#e0e0e0]'
                }`}
              >
                Pending ({pendingCount})
              </button>
              <button
                onClick={() => setApprovalFilter('approved')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  approvalFilter === 'approved'
                    ? 'bg-[#d4af37] text-black shadow-sm'
                    : 'text-[#888] hover:text-[#e0e0e0]'
                }`}
              >
                Approved ({approvedCount})
              </button>
              <button
                onClick={() => setApprovalFilter('rejected')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  approvalFilter === 'rejected'
                    ? 'bg-[#d4af37] text-black shadow-sm'
                    : 'text-[#888] hover:text-[#e0e0e0]'
                }`}
              >
                Needs Revision ({rejectedCount})
              </button>
              <button
                onClick={() => setApprovalFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  approvalFilter === 'all'
                    ? 'bg-[#d4af37] text-black shadow-sm'
                    : 'text-[#888] hover:text-[#e0e0e0]'
                }`}
              >
                All ({properties.length})
              </button>
            </div>
          </div>

          {/* Queue List and Inspector Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
            
            {/* Left Queue Column */}
            <div className="lg:col-span-5 space-y-3 overflow-y-auto max-h-[750px] pr-1">
              {filteredListings.length === 0 ? (
                <div className="p-8 text-center bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] space-y-4 animate-fade-in relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-[#d4af37]/5 blur-[70px] rounded-full pointer-events-none" />
                  <img
                    src={emptyQueueIllustration}
                    alt="Empty Pending Approval Queue"
                    referrerPolicy="no-referrer"
                    className="w-40 h-40 sm:w-48 sm:h-48 object-cover rounded-2xl mx-auto shadow-2xl border border-[#2a2a2a]"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                      Queue Cleared • 100% Verified
                    </span>
                    <h3 className="text-base font-serif font-bold text-[#f5f5f5] pt-1">
                      No Listings Awaiting Review
                    </h3>
                    <p className="text-xs text-[#888] max-w-xs mx-auto leading-relaxed">
                      All land titles (C of O, survey plans) and multi-angle room photography have been audited and published.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
                    <button
                      onClick={simulatePendingListingSubmission}
                      className="w-full sm:w-auto px-3.5 py-2 bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-bold text-xs rounded-xl shadow-lg shadow-[#d4af37]/15 flex items-center justify-center gap-1.5 hover:opacity-95 transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Simulate New Submission</span>
                    </button>
                    <button
                      onClick={() => setApprovalFilter('all')}
                      className="w-full sm:w-auto px-3 py-2 bg-[#181818] hover:bg-[#222] text-[#ccc] font-semibold text-xs rounded-xl border border-[#2e2e2e] transition-colors"
                    >
                      <span>View All ({properties.length})</span>
                    </button>
                  </div>
                </div>
              ) : (
                filteredListings.map(p => {
                  const isSelected = selectedProperty?.id === p.id;
                  const status = p.approvalStatus || 'approved';
                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        setSelectedPropertyId(p.id);
                        setShowRejectForm(false);
                        setShowRevisionForm(false);
                      }}
                      className={`p-4 rounded-3xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#181818] border-[#d4af37] shadow-xl shadow-[#d4af37]/10'
                          : 'bg-[#0e0e0e] hover:bg-[#141414] border-[#1f1f1f]'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <img
                          src={p.images[0]?.url}
                          alt={p.title}
                          className="w-20 h-20 rounded-2xl object-cover border border-[#262626] shrink-0"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-[#888] uppercase tracking-wider">
                              {p.propertyType} • {p.listingType}
                            </span>
                            {status === 'pending_review' && (
                              <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[9px] font-bold rounded-lg uppercase">
                                ⏳ Pending
                              </span>
                            )}
                            {status === 'approved' && (
                              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold rounded-lg uppercase">
                                ✓ Approved
                              </span>
                            )}
                            {status === 'rejected' && (
                              <span className="px-2 py-0.5 bg-red-500/10 text-red-400 border border-red-500/30 text-[9px] font-bold rounded-lg uppercase">
                                ✕ Rejected
                              </span>
                            )}
                          </div>

                          <h4 className="text-xs font-bold text-[#f0f0f0] truncate">{p.title}</h4>
                          <p className="text-[11px] text-[#888] truncate">{p.address}, {p.city}</p>
                          
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-xs font-serif font-bold text-[#d4af37]">
                              ₦{p.price.toLocaleString()}
                            </span>
                            <span className="text-[10px] text-[#777]">
                              {p.documents?.length || 0} Docs • {p.images.length} Angles
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right Detailed Inspector Column */}
            <div className="lg:col-span-7 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] p-6 space-y-6 flex flex-col justify-between">
              {selectedProperty ? (
                <div className="space-y-6">
                  
                  {/* Property Header Summary */}
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1c1c1c]">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-serif font-bold text-[#f5f5f5]">{selectedProperty.title}</h3>
                        <span className="px-2 py-0.5 bg-[#1a1a1a] text-[#d4af37] text-[10px] font-bold uppercase rounded-lg border border-[#d4af37]/30">
                          {selectedProperty.approvalStatus || 'approved'}
                        </span>
                      </div>
                      <p className="text-xs text-[#888] mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#d4af37]" /> {selectedProperty.address}, {selectedProperty.city}, {selectedProperty.state}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-lg font-serif font-bold text-[#d4af37] block leading-none">
                        ₦{selectedProperty.price.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-[#888] uppercase">{selectedProperty.listingType === 'rent' ? 'Per Annum' : 'Purchase Price'}</span>
                    </div>
                  </div>

                  {/* Submitter & Agent Integrity Info */}
                  <div className="p-3.5 bg-[#141414] rounded-2xl border border-[#222] grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-[10px] text-[#777] block">Submitted By:</span>
                      <span className="font-bold text-[#f0f0f0]">{selectedProperty.submittedBy?.userName || selectedProperty.agent.name}</span>
                      <span className="text-[10px] text-[#888] block">{selectedProperty.submittedBy?.role || 'Licensed Agent'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#777] block">Contact Details:</span>
                      <span className="font-bold text-[#f0f0f0]">{selectedProperty.agent.phone}</span>
                      <span className="text-[10px] text-[#888] block">{selectedProperty.agent.email}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#777] block">Agent Rating:</span>
                      <span className="font-bold text-[#d4af37]">★ {selectedProperty.agent.rating} ({selectedProperty.agent.reviewsCount} reviews)</span>
                      <span className="text-[10px] text-emerald-400 block">✓ ID Stamped</span>
                    </div>
                  </div>

                  {/* Multi-Angle Photo Audits */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-[#f0f0f0] uppercase tracking-wider flex items-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-[#d4af37]" /> Multi-Angle Photography Audit ({selectedProperty.images.length} Angles)
                      </h4>
                      <span className="text-[10px] text-emerald-400 font-semibold">✓ Multi-Room Validated</span>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {selectedProperty.images.map((img, i) => (
                        <div key={img.id || i} className="group relative rounded-xl overflow-hidden border border-[#262626] aspect-video">
                          <img src={img.url} alt={img.angleName} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          <span className="absolute bottom-1 left-1.5 text-[9px] font-bold text-white truncate max-w-[90%]">
                            {img.angleName}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Attached Legal Title Documents Audit */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-[#f0f0f0] uppercase tracking-wider flex items-center gap-1.5">
                        <FileCheck className="w-3.5 h-3.5 text-[#d4af37]" /> Attached Land Title Documents ({selectedProperty.documents?.length || 0})
                      </h4>
                      <span className="text-[10px] text-[#777]">Certified by Compliance Board</span>
                    </div>

                    {(!selectedProperty.documents || selectedProperty.documents.length === 0) ? (
                      <div className="p-3 bg-[#161616] rounded-xl border border-[#282828] text-xs text-amber-400 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>Warning: No official title documents attached yet. Revision required before publication.</span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {selectedProperty.documents.map(doc => (
                          <div key={doc.id} className="p-3 bg-[#141414] rounded-2xl border border-[#222] flex items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2.5">
                              <FileText className="w-4 h-4 text-[#d4af37]" />
                              <div>
                                <span className="font-bold text-[#f0f0f0] block">{doc.name}</span>
                                <span className="text-[10px] text-[#888] uppercase">{doc.type.replace(/_/g, ' ')} • {doc.fileSize}</span>
                                {doc.notes && <p className="text-[10px] text-[#aaa] mt-0.5">{doc.notes}</p>}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                onClick={() => setInspectingDoc({ property: selectedProperty, doc })}
                                className="px-2.5 py-1 rounded-xl text-[10px] font-bold bg-[#1d1d1d] hover:bg-[#282828] text-[#d4af37] border border-[#d4af37]/30 flex items-center gap-1 transition-colors cursor-pointer"
                                title="Inspect high-resolution title deed & cadastral survey"
                              >
                                <Eye className="w-3 h-3" />
                                <span>View Document</span>
                              </button>

                              <button
                                onClick={() => verifyPropertyDocument(selectedProperty.id, doc.id, !doc.verified)}
                                className={`px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                                  doc.verified
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                    : 'bg-[#222] text-[#888] hover:text-[#e0e0e0]'
                                }`}
                              >
                                {doc.verified ? <Check className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                                {doc.verified ? 'Verified' : 'Mark Verified'}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Rejection / Revision Forms */}
                  {showRejectForm && (
                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl space-y-3">
                      <h5 className="text-xs font-bold text-red-400 flex items-center gap-1.5">
                        <XCircle className="w-4 h-4" /> Specify Rejection Reason
                      </h5>
                      <textarea
                        rows={2}
                        placeholder="e.g. Uploaded Deed of Sublease missing Governor's consent seal..."
                        value={rejectReasonInput}
                        onChange={e => setRejectReasonInput(e.target.value)}
                        className="w-full p-2 bg-[#0d0d0d] border border-red-500/40 rounded-xl text-xs text-[#e0e0e0]"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setShowRejectForm(false)}
                          className="px-3 py-1.5 text-xs text-[#888]"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleReject(selectedProperty.id)}
                          className="px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-xl"
                        >
                          Confirm Rejection
                        </button>
                      </div>
                    </div>
                  )}

                  {showRevisionForm && (
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-3">
                      <h5 className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" /> Request Document Revisions from Submitter
                      </h5>
                      <textarea
                        rows={2}
                        placeholder="e.g. Please provide high-resolution scan of Survey Plan page 2..."
                        value={revisionNoteInput}
                        onChange={e => setRevisionNoteInput(e.target.value)}
                        className="w-full p-2 bg-[#0d0d0d] border border-amber-500/40 rounded-xl text-xs text-[#e0e0e0]"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setShowRevisionForm(false)}
                          className="px-3 py-1.5 text-xs text-[#888]"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleRequestRevision(selectedProperty.id)}
                          className="px-4 py-1.5 bg-amber-600 hover:bg-amber-500 text-black text-xs font-bold rounded-xl"
                        >
                          Send Revision Request
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Primary Decision Action Controls */}
                  <div className="pt-4 border-t border-[#1c1c1c] flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={() => openPropertyDetail(selectedProperty)}
                      className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#252525] text-xs font-semibold text-[#e0e0e0] rounded-xl border border-[#333]"
                    >
                      Preview Public Card
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowRevisionForm(true)}
                        className="px-3.5 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-xs font-semibold rounded-xl border border-amber-500/30 transition-colors"
                      >
                        Request Revision
                      </button>

                      <button
                        onClick={() => setShowRejectForm(true)}
                        className="px-3.5 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-semibold rounded-xl border border-red-500/30 transition-colors"
                      >
                        Reject
                      </button>

                      <button
                        onClick={() => handleApprove(selectedProperty.id)}
                        className="px-5 py-2 bg-gradient-to-r from-[#d4af37] to-[#b39129] hover:from-[#e2bc40] hover:to-[#c4a132] text-black font-bold text-xs rounded-xl shadow-lg flex items-center gap-1.5 transition-all"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve & Publish to Marketplace</span>
                      </button>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-xs text-[#666]">
                  Select a property from the left list to inspect details.
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* LEGAL DEEDS REPOSITORY TAB */}
      {adminPanelTab === 'documents' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
                Certified Legal Deeds & Title Repository ({filteredDocs.length})
              </h2>
              <p className="text-xs text-[#888]">Centralized audit database of registered C of O certificates, survey plans, and building permits.</p>
            </div>

            {/* Filter and Search */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#777] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search document name or property..."
                  value={docSearchQuery}
                  onChange={e => setDocSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-2 bg-[#121212] border border-[#242424] rounded-xl text-xs text-[#e0e0e0] w-56 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <select
                value={docTypeFilter}
                onChange={e => setDocTypeFilter(e.target.value)}
                className="px-3 py-2 bg-[#121212] border border-[#242424] rounded-xl text-xs text-[#e0e0e0]"
              >
                <option value="all">All Document Types</option>
                <option value="c_of_o">Certificate of Occupancy (C of O)</option>
                <option value="survey_plan">Cadastral Survey Plan</option>
                <option value="deed_of_assignment">Deed of Assignment</option>
                <option value="tax_clearance">Tax Clearance Certificate</option>
                <option value="structural_report">Structural Integrity Report</option>
              </select>
            </div>
          </div>

          <div className="bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] overflow-hidden">
            <div className="divide-y divide-[#1a1a1a]">
              {filteredDocs.map(({ property, doc }) => (
                <div key={doc.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#121212] transition-colors">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-[#f0f0f0]">{doc.name}</h4>
                        {doc.verified ? (
                          <span className="px-2 py-0.2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold rounded-md uppercase">
                            ✓ Verified
                          </span>
                        ) : (
                          <span className="px-2 py-0.2 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[9px] font-bold rounded-md uppercase">
                            Pending Audit
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#888]">
                        Associated Property: <strong className="text-[#d4af37] cursor-pointer hover:underline" onClick={() => openPropertyDetail(property)}>{property.title}</strong> ({property.city})
                      </p>
                      <p className="text-[10px] text-[#666]">
                        Type: {doc.type.replace(/_/g, ' ').toUpperCase()} • Size: {doc.fileSize} • Uploaded: {doc.uploadedAt} {doc.verifiedBy && `• Verified by: ${doc.verifiedBy}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => setInspectingDoc({ property, doc })}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#1a1a1a] hover:bg-[#242424] text-[#d4af37] border border-[#d4af37]/30 flex items-center gap-1.5 transition-colors cursor-pointer"
                      title="Inspect full-fidelity document"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect Deed</span>
                    </button>

                    <button
                      onClick={() => verifyPropertyDocument(property.id, doc.id, !doc.verified)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        doc.verified
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20'
                          : 'bg-[#222] hover:bg-[#333] text-[#e0e0e0]'
                      }`}
                    >
                      {doc.verified ? '✓ Verified Stamped' : 'Mark as Verified'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AGENT CREDENTIALS & VERIFICATIONS QUEUE TAB */}
      {adminPanelTab === 'verifications' && (
        <AgentVerificationsTab />
      )}

      {/* USERS & AGENTS DIRECTORY TAB */}
      {adminPanelTab === 'users' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
                Users & Realtor Registry ({allUsers.length})
              </h2>
              <p className="text-xs text-[#888]">
                Administrative oversight of verified agents, developers, landlords, and platform credentials.
              </p>
            </div>

            <button
              onClick={() => setAdminPanelTab('verifications')}
              className="px-4 py-2 bg-[#1c1c1c] hover:bg-[#252525] text-xs font-bold text-[#d4af37] rounded-xl border border-[#d4af37]/30 flex items-center gap-1.5 self-start sm:self-auto transition-colors"
            >
              <Award className="w-4 h-4" />
              <span>Review Agent Credentials ({pendingCredentialsCount} Pending)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {allUsers.map(user => (
              <div key={user.id} className="p-5 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] space-y-4 shadow-lg flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img src={user.avatar} alt={user.name} className="w-14 h-14 rounded-2xl object-cover border border-[#222]" />
                      {user.verifiedBadge && (
                        <span className="absolute -bottom-1 -right-1 p-1 bg-[#d4af37] text-black rounded-full shadow-md" title="Gold Shield Certified">
                          <ShieldCheck className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-bold text-[#f0f0f0]">{user.name}</h4>
                        {user.verifiedBadge && (
                          <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                        )}
                      </div>
                      <span className="px-2 py-0.5 bg-[#1a1a1a] text-[#d4af37] text-[10px] font-bold rounded-md uppercase">
                        {user.role}
                      </span>
                      <p className="text-[10px] text-[#777] mt-0.5">{user.agencyName || 'Private Resident'}</p>
                    </div>
                  </div>

                  <div className="p-2.5 bg-[#141414] rounded-xl border border-[#222] text-[11px] space-y-1 text-[#aaa]">
                    <p className="truncate">📧 {user.email}</p>
                    <p>📞 {user.phone}</p>
                    {user.badgeNumber && (
                      <p className="text-[#d4af37] font-mono text-[10px]">🛡️ Badge #{user.badgeNumber}</p>
                    )}
                    <p className="text-[10px] text-[#666]">
                      Status: <span className="text-[#e0e0e0] font-semibold">{user.agentVerificationStatus === 'verified' ? 'Verified Practitioner' : user.agentVerificationStatus === 'pending' ? 'Pending Review' : 'Standard'}</span>
                    </p>
                  </div>
                </div>

                {/* Admin Compliance Controls */}
                <div className="pt-2 border-t border-[#1a1a1a] space-y-2">
                  {user.role !== 'admin' && (
                    <button
                      onClick={() => {
                        if (user.verifiedBadge) {
                          revokeAgentVerifiedBadge(user.id, 'Admin manual status review');
                        } else {
                          grantAgentVerifiedBadge(user.id);
                        }
                      }}
                      className={`w-full py-2 px-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                        user.verifiedBadge
                          ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30'
                          : 'bg-[#d4af37]/10 hover:bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{user.verifiedBadge ? 'Revoke Gold Shield' : 'Grant Gold Shield'}</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SYSTEM AUDIT STREAM TAB */}
      {adminPanelTab === 'logs' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
              System Audit Stream & Security Ledger
            </h2>
            <p className="text-xs text-[#888]">Chronological compliance log of document approvals, property status transitions, and agent certifications.</p>
          </div>

          <div className="bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] p-6 space-y-4">
            {[
              { id: '1', time: 'Just now', action: 'Listing Verification', detail: 'Victoria Sterling reviewed Eko Atlantic Penthouse C of O Document No. 49.', type: 'approval' },
              { id: '2', time: '12 mins ago', action: 'Multi-Angle Validation', detail: '4 room angle photos certified for Ikoyi Waterfront Villa.', type: 'inspection' },
              { id: '3', time: '1 hour ago', action: 'Revision Requested', detail: 'Survey plan resolution update requested from David Miller.', type: 'revision' },
              { id: '4', time: '3 hours ago', action: 'New Property Submission', detail: 'Sarah Jenkins submitted Skyview Penthouse in Eko Atlantic for compliance audit.', type: 'submission' },
              { id: '5', time: 'Yesterday', action: 'Governor’s Consent Stamped', detail: 'Victoria Sterling verified Land Registry endorsement.', type: 'approval' }
            ].map(log => (
              <div key={log.id} className="p-3.5 bg-[#141414] rounded-2xl border border-[#222] flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#d4af37]/10 text-[#d4af37] flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <span className="font-bold text-[#f0f0f0] block">{log.action}: <span className="font-normal text-[#aaa]">{log.detail}</span></span>
                    <span className="text-[10px] text-[#666]">{log.time}</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 bg-[#1f1f1f] text-[#888] text-[10px] font-bold rounded-lg uppercase">
                  Audited
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PROPERTY DOCUMENT VIEWER MODAL */}
      {inspectingDoc && (
        <PropertyDocumentViewerModal
          property={inspectingDoc.property}
          document={inspectingDoc.doc}
          isOpen={true}
          onClose={() => setInspectingDoc(null)}
          onVerifyDocument={verifyPropertyDocument}
          onApproveListing={(propId) => {
            approveProperty(propId);
            setInspectingDoc(null);
          }}
          onRejectListing={(propId, reason) => {
            rejectProperty(propId, reason);
            setInspectingDoc(null);
          }}
          onRequestRevision={(propId, note) => {
            requestDocumentRevision(propId, note);
            setInspectingDoc(null);
          }}
        />
      )}

    </div>
  );
};
