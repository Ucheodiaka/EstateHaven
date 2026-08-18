import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Property, PropertyDocument, ApprovalStatus } from '../types';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  FileCheck,
  Camera,
  Eye,
  Building2,
  Calendar,
  User,
  Search,
  Check,
  Clock,
  Sparkles,
  ExternalLink,
  Layers,
  FileCode,
  ShieldAlert,
  ArrowRight,
  ZoomIn,
  RefreshCw,
  Plus
} from 'lucide-react';

export const AdminApprovalModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    properties,
    currentUser,
    switchUser,
    allUsers,
    approveProperty,
    rejectProperty,
    verifyPropertyDocument,
    requestDocumentRevision,
    simulatePendingListingSubmission,
    openPropertyDetail
  } = useApp();

  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | ApprovalStatus>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPropId, setSelectedPropId] = useState<string | null>(null);
  const [activeInspectorTab, setActiveInspectorTab] = useState<'documents' | 'photos' | 'overview'>('documents');

  // Inspection states
  const [previewDoc, setPreviewDoc] = useState<PropertyDocument | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [rejectModalOpen, setRejectModalOpen] = useState<boolean>(false);
  const [customRejectReason, setCustomRejectReason] = useState<string>('');
  const [revisionModalOpen, setRevisionModalOpen] = useState<boolean>(false);
  const [revisionNote, setRevisionNote] = useState<string>('');

  if (activeModal !== 'admin_approvals') return null;

  // Filter listings based on approval status and search
  const approvalListings = properties.filter(prop => {
    const status: ApprovalStatus = prop.approvalStatus || 'approved';
    if (selectedStatusFilter !== 'all' && status !== selectedStatusFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = prop.title.toLowerCase().includes(q);
      const matchCity = prop.city.toLowerCase().includes(q);
      const matchAgent = prop.agent?.name?.toLowerCase().includes(q) || prop.submittedBy?.userName?.toLowerCase().includes(q);
      if (!matchTitle && !matchCity && !matchAgent) return false;
    }
    return true;
  });

  const selectedProperty = properties.find(p => p.id === (selectedPropId || approvalListings[0]?.id)) || approvalListings[0];

  const pendingCount = properties.filter(p => p.approvalStatus === 'pending_review').length;
  const approvedCount = properties.filter(p => p.approvalStatus === 'approved' || !p.approvalStatus).length;
  const rejectedCount = properties.filter(p => p.approvalStatus === 'rejected').length;

  const rejectionPresets = [
    "Incomplete Title Documents: Missing Governor's Consent or verified Certificate of Occupancy (C of O) seal.",
    "Image Compliance: Less than 3 distinct room angles provided. Multi-angle room inspection is mandatory.",
    "Image Compliance: Low-resolution, blurry, or third-party watermarked images detected.",
    "Ownership Mandate: Vendor identification does not match registered title name without certified Power of Attorney.",
    "Price Discrepancy: Listed price unit mismatch or unrealistic valuation requiring documentary justification."
  ];

  const handleApprove = (prop: Property) => {
    approveProperty(prop.id);
  };

  const handleRejectConfirm = () => {
    if (!selectedProperty || !customRejectReason.trim()) return;
    rejectProperty(selectedProperty.id, customRejectReason.trim());
    setRejectModalOpen(false);
    setCustomRejectReason('');
  };

  const handleRevisionConfirm = () => {
    if (!selectedProperty || !revisionNote.trim()) return;
    requestDocumentRevision(selectedProperty.id, revisionNote.trim());
    setRevisionModalOpen(false);
    setRevisionNote('');
  };

  const verifiedDocsCount = (selectedProperty?.documents || []).filter(d => d.verified).length;
  const totalDocsCount = (selectedProperty?.documents || []).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in text-[#e0e0e0]">
      <div className="bg-[#0a0a0a] rounded-3xl shadow-2xl border border-[#262626] w-full max-w-7xl h-[92vh] flex flex-col overflow-hidden">
        
        {/* Top Hub Header */}
        <div className="px-6 py-4 border-b border-[#1f1f1f] bg-[#0d0d0d] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#8c7320] flex items-center justify-center text-black shadow-lg shadow-[#d4af37]/20 font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-serif font-bold text-[#f5f5f5] tracking-tight">
                  Admin Listing Verification & Compliance Portal
                </h2>
                <span className="bg-[#d4af37]/15 text-[#d4af37] text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-[#d4af37]/30 tracking-wider">
                  Admin Only
                </span>
              </div>
              <p className="text-xs text-[#888888]">
                Audit property title deeds, Cadastral survey plans, and multi-angle room photography before marketplace publishing.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Simulate Button for Testing */}
            <button
              onClick={simulatePendingListingSubmission}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1a1a] hover:bg-[#252525] text-[#d4af37] border border-[#d4af37]/30 hover:border-[#d4af37] rounded-xl text-xs font-bold transition-all"
              title="Add a sample unverified listing to test approval flow"
            >
              <Plus className="w-3.5 h-3.5" />
              Simulate New Submission
            </button>

            <button
              onClick={() => setActiveModal('none')}
              className="p-2 rounded-xl text-[#888888] hover:text-white hover:bg-[#1f1f1f] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Admin Identity & Role Checker Notice */}
        {currentUser.role !== 'admin' && (
          <div className="px-6 py-2.5 bg-[#d4af37]/10 border-b border-[#d4af37]/20 flex flex-wrap items-center justify-between text-xs gap-2">
            <div className="flex items-center gap-2 text-[#d4af37]">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>You are currently testing as <strong>{currentUser.name} ({currentUser.role})</strong>. Switch to Administrator for full verified signing privileges:</span>
            </div>
            <button
              onClick={() => {
                const adminUser = allUsers.find(u => u.role === 'admin') || allUsers[0];
                switchUser(adminUser.id);
              }}
              className="px-3 py-1 bg-[#d4af37] hover:bg-[#c5a028] text-black font-extrabold rounded-lg text-xs transition-colors"
            >
              Switch to Admin (Victoria Sterling)
            </button>
          </div>
        )}

        {/* Status Filter & Search Bar */}
        <div className="px-6 py-3 border-b border-[#1a1a1a] bg-[#080808] flex flex-wrap items-center justify-between gap-3 shrink-0">
          
          {/* Status Tabs with Counters */}
          <div className="flex items-center gap-1.5 p-1 bg-[#121212] rounded-xl border border-[#222]">
            <button
              onClick={() => setSelectedStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedStatusFilter === 'all'
                  ? 'bg-[#222] text-[#f5f5f5] shadow-sm'
                  : 'text-[#888] hover:text-[#e0e0e0]'
              }`}
            >
              All Submissions ({properties.length})
            </button>

            <button
              onClick={() => setSelectedStatusFilter('pending_review')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedStatusFilter === 'pending_review'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'text-[#888] hover:text-amber-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              Pending Approval ({pendingCount})
            </button>

            <button
              onClick={() => setSelectedStatusFilter('approved')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedStatusFilter === 'approved'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-[#888] hover:text-emerald-300'
              }`}
            >
              Approved Live ({approvedCount})
            </button>

            <button
              onClick={() => setSelectedStatusFilter('rejected')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedStatusFilter === 'rejected'
                  ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                  : 'text-[#888] hover:text-red-300'
              }`}
            >
              Needs Correction ({rejectedCount})
            </button>
          </div>

          {/* Search box */}
          <div className="relative min-w-[240px] flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#666]" />
            <input
              type="text"
              placeholder="Search by title, agent name, or city..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-[#121212] border border-[#262626] focus:border-[#d4af37] rounded-xl text-xs text-[#e0e0e0] placeholder-[#666] outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#666] hover:text-white text-xs"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Main Split Layout: Left Queue / Right Detailed Inspector */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left Column: Listings Queue */}
          <div className="w-full md:w-[380px] lg:w-[420px] border-r border-[#1a1a1a] bg-[#0c0c0c] flex flex-col shrink-0 overflow-hidden">
            <div className="p-3.5 border-b border-[#181818] flex items-center justify-between text-xs text-[#888888]">
              <span className="font-semibold uppercase tracking-wider text-[11px] text-[#a0a0a0]">
                Review Queue ({approvalListings.length})
              </span>
              <span className="text-[11px] text-[#d4af37]">
                Click listing to inspect
              </span>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#151515] p-2 space-y-1.5">
              {approvalListings.length === 0 ? (
                <div className="py-16 text-center text-[#777] p-4">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500/50 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-[#bbb]">Queue is Empty</p>
                  <p className="text-xs text-[#666] mt-1">No listings currently match this filter criteria.</p>
                </div>
              ) : (
                approvalListings.map(prop => {
                  const isSelected = selectedProperty?.id === prop.id;
                  const status = prop.approvalStatus || 'approved';
                  const docCount = prop.documents?.length || 0;
                  const verifiedCount = (prop.documents || []).filter(d => d.verified).length;

                  return (
                    <div
                      key={prop.id}
                      onClick={() => setSelectedPropId(prop.id)}
                      className={`p-3 rounded-2xl cursor-pointer transition-all border text-left ${
                        isSelected
                          ? 'bg-[#181818] border-[#d4af37] shadow-lg shadow-[#d4af37]/5'
                          : 'bg-[#111111] border-[#1e1e1e] hover:border-[#333] hover:bg-[#141414]'
                      }`}
                    >
                      <div className="flex gap-3">
                        <img
                          src={prop.images[0]?.url || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=300&q=80'}
                          alt={prop.title}
                          className="w-20 h-20 rounded-xl object-cover ring-1 ring-[#2a2a2a] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                              status === 'pending_review'
                                ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                                : status === 'approved'
                                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                                : 'bg-red-500/15 text-red-400 border-red-500/30'
                            }`}>
                              {status === 'pending_review' ? 'Pending Review' : status === 'approved' ? 'Approved' : 'Needs Correction'}
                            </span>
                            <span className="text-[10px] text-[#777]">
                              {prop.createdAt}
                            </span>
                          </div>

                          <h4 className="text-xs font-bold text-[#f0f0f0] truncate">
                            {prop.title}
                          </h4>
                          
                          <p className="text-xs font-extrabold text-[#d4af37] mt-0.5">
                            ₦{prop.price.toLocaleString()}{prop.listingType === 'rent' ? '/mo' : ''}
                          </p>

                          <div className="flex items-center justify-between text-[11px] text-[#777] mt-2 pt-1.5 border-t border-[#1e1e1e]">
                            <span className="truncate">
                              By: {prop.submittedBy?.userName || prop.agent.name}
                            </span>
                            <span className={`flex items-center gap-1 font-semibold ${verifiedCount === docCount && docCount > 0 ? 'text-emerald-400' : 'text-[#888]'}`}>
                              <FileCheck className="w-3 h-3" />
                              {verifiedCount}/{docCount} Docs
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Deep Inspection Workspace */}
          {selectedProperty ? (
            <div className="flex-1 flex flex-col bg-[#080808] overflow-hidden">
              
              {/* Header Details of Selected Property */}
              <div className="p-5 border-b border-[#1a1a1a] bg-[#0d0d0d] flex flex-wrap items-start justify-between gap-4 shrink-0">
                <div className="min-w-0 max-w-2xl">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                      selectedProperty.approvalStatus === 'pending_review'
                        ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                        : selectedProperty.approvalStatus === 'approved' || !selectedProperty.approvalStatus
                        ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                        : 'bg-red-500/15 text-red-400 border-red-500/30'
                    }`}>
                      {selectedProperty.approvalStatus === 'pending_review' ? 'Awaiting Verification' : selectedProperty.approvalStatus === 'approved' || !selectedProperty.approvalStatus ? 'Marketplace Active' : 'Rejected'}
                    </span>
                    <span className="text-xs text-[#888]">•</span>
                    <span className="text-xs text-[#888]">{selectedProperty.propertyType.toUpperCase()} for {selectedProperty.listingType.toUpperCase()}</span>
                    <span className="text-xs text-[#888]">•</span>
                    <span className="text-xs text-[#888]">{selectedProperty.address}, {selectedProperty.city}</span>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#f5f5f5] leading-tight">
                    {selectedProperty.title}
                  </h3>

                  <div className="flex items-center gap-4 mt-2 text-xs text-[#a0a0a0]">
                    <span className="text-base font-extrabold text-[#d4af37]">
                      ₦{selectedProperty.price.toLocaleString()}{selectedProperty.listingType === 'rent' ? '/mo' : ''}
                    </span>
                    <span>•</span>
                    <span>{selectedProperty.bedrooms} Beds</span>
                    <span>•</span>
                    <span>{selectedProperty.bathrooms} Baths</span>
                    <span>•</span>
                    <span>{selectedProperty.sqft.toLocaleString()} Sq Ft</span>
                    <span>•</span>
                    <span>Built {selectedProperty.yearBuilt}</span>
                  </div>
                </div>

                {/* Submitting Agent Info */}
                <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#141414] border border-[#222]">
                  <img
                    src={selectedProperty.submittedBy?.role ? selectedProperty.agent.avatar : selectedProperty.agent.avatar}
                    alt={selectedProperty.agent.name}
                    className="w-10 h-10 rounded-xl object-cover ring-1 ring-[#d4af37]/30"
                  />
                  <div className="text-left text-xs">
                    <p className="font-bold text-[#e0e0e0] flex items-center gap-1">
                      {selectedProperty.submittedBy?.userName || selectedProperty.agent.name}
                      <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                    </p>
                    <p className="text-[11px] text-[#888]">
                      {selectedProperty.agent.agencyName || 'Registered Agent'}
                    </p>
                    <p className="text-[10px] text-[#666]">
                      {selectedProperty.agent.phone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Rejection Notice Banner if Rejected */}
              {selectedProperty.approvalStatus === 'rejected' && (
                <div className="mx-6 mt-4 p-3 bg-red-950/30 border border-red-800/40 rounded-2xl flex items-start gap-3 text-xs text-red-200">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-red-300 block">Correction Required (Notice sent to Agent):</span>
                    <p className="text-red-200/90 mt-0.5">{selectedProperty.rejectionReason}</p>
                    {selectedProperty.reviewedBy && (
                      <span className="text-[10px] text-red-400/70 block mt-1">
                        Reviewed by {selectedProperty.reviewedBy} at {selectedProperty.reviewedAt ? new Date(selectedProperty.reviewedAt).toLocaleString() : ''}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Inspection Workspace Tabs */}
              <div className="px-6 border-b border-[#1f1f1f] bg-[#0c0c0c] flex items-center gap-2">
                <button
                  onClick={() => setActiveInspectorTab('documents')}
                  className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
                    activeInspectorTab === 'documents'
                      ? 'border-[#d4af37] text-[#d4af37]'
                      : 'border-transparent text-[#888] hover:text-[#e0e0e0]'
                  }`}
                >
                  <FileCheck className="w-4 h-4" />
                  Official Title & Legal Documents ({totalDocsCount})
                </button>

                <button
                  onClick={() => setActiveInspectorTab('photos')}
                  className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
                    activeInspectorTab === 'photos'
                      ? 'border-[#d4af37] text-[#d4af37]'
                      : 'border-transparent text-[#888] hover:text-[#e0e0e0]'
                  }`}
                >
                  <Camera className="w-4 h-4" />
                  Multi-Angle Photography Audit ({selectedProperty.images.length})
                </button>

                <button
                  onClick={() => setActiveInspectorTab('overview')}
                  className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
                    activeInspectorTab === 'overview'
                      ? 'border-[#d4af37] text-[#d4af37]'
                      : 'border-transparent text-[#888] hover:text-[#e0e0e0]'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  Listing Copy & Specs
                </button>
              </div>

              {/* Inspector Body Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* TAB 1: OFFICIAL DOCUMENTS VAULT */}
                {activeInspectorTab === 'documents' && (
                  <div className="space-y-5">
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-[#f0f0f0]">
                          Title Deeds, Land Registry, & Planning Permits
                        </h4>
                        <p className="text-xs text-[#888] mt-0.5">
                          Inspect attached legal deeds. Check mark each document to certify authenticity before approving listing.
                        </p>
                      </div>

                      <span className="text-xs font-bold text-[#d4af37] bg-[#141414] px-3 py-1.5 rounded-xl border border-[#2a2a2a]">
                        {verifiedDocsCount} of {totalDocsCount} Certified
                      </span>
                    </div>

                    {(!selectedProperty.documents || selectedProperty.documents.length === 0) ? (
                      <div className="p-8 text-center bg-[#111] rounded-2xl border border-dashed border-[#333]">
                        <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                        <h5 className="text-xs font-bold text-[#e0e0e0]">No Verification Documents Attached</h5>
                        <p className="text-[11px] text-[#777] mt-1 max-w-md mx-auto">
                          The submitter has not provided ownership documents for this property. You may request a revision before approving.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3.5">
                        {selectedProperty.documents.map((doc, idx) => (
                          <div
                            key={doc.id || idx}
                            className={`p-4 rounded-2xl border transition-all ${
                              doc.verified
                                ? 'bg-[#0f1712] border-emerald-500/40'
                                : 'bg-[#111111] border-[#222222]'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="flex items-start gap-3">
                                <div className={`p-2.5 rounded-xl shrink-0 ${
                                  doc.verified ? 'bg-emerald-500/20 text-emerald-400' : 'bg-[#1e1e1e] text-[#d4af37]'
                                }`}>
                                  <FileText className="w-5 h-5" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <h5 className="text-xs font-bold text-[#f5f5f5]">
                                      {doc.name}
                                    </h5>
                                    {doc.verified ? (
                                      <span className="bg-emerald-500/15 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Certified
                                      </span>
                                    ) : (
                                      <span className="bg-amber-500/15 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded-md">
                                        Pending Check
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-[#888] mt-0.5">
                                    Type: <span className="text-[#bbb] uppercase font-semibold">{doc.type.replace(/_/g, ' ')}</span> • Size: {doc.fileSize} • Uploaded: {doc.uploadedAt}
                                  </p>
                                  {doc.notes && (
                                    <p className="text-[11px] text-[#a0a0a0] bg-[#161616] px-2.5 py-1 rounded-lg mt-2 border border-[#222]">
                                      ℹ️ {doc.notes}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                                <button
                                  onClick={() => setPreviewDoc(doc)}
                                  className="px-3 py-1.5 bg-[#1a1a1a] hover:bg-[#252525] text-xs font-bold text-[#e0e0e0] border border-[#2e2e2e] rounded-xl flex items-center gap-1.5 transition-colors"
                                >
                                  <Eye className="w-3.5 h-3.5 text-[#d4af37]" />
                                  Preview File
                                </button>

                                <button
                                  onClick={() => verifyPropertyDocument(selectedProperty.id, doc.id, !doc.verified)}
                                  className={`px-3 py-1.5 text-xs font-extrabold rounded-xl flex items-center gap-1.5 transition-all ${
                                    doc.verified
                                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-red-500/20 hover:text-red-300 hover:border-red-500/40'
                                      : 'bg-[#d4af37] text-black hover:bg-[#c5a028]'
                                  }`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  {doc.verified ? 'Certified (Click to Revoke)' : 'Certify & Verify'}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Verification Protocol Checklist */}
                    <div className="p-4 bg-[#111111] rounded-2xl border border-[#222] text-xs space-y-2.5">
                      <h5 className="font-bold text-[#d4af37] flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        Administrator Legal Audit Protocol:
                      </h5>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[#999]">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Check Certificate of Occupancy registration stamp number</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Validate Cadastral Survey Plan coordinates against Lagos State GIS</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Ensure physical planning development approval is endorsed</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Cross-reference vendor Government ID with title deed records</span>
                        </li>
                      </ul>
                    </div>

                  </div>
                )}

                {/* TAB 2: MULTI-ANGLE PHOTOGRAPHY AUDIT */}
                {activeInspectorTab === 'photos' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-[#f0f0f0]">
                          Multi-Angle Room & Exterior Quality Inspection
                        </h4>
                        <p className="text-xs text-[#888] mt-0.5">
                          High-standard marketplaces require at least 3 distinct room angles with no obstructive watermarks or distorted wide-angle stretching.
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#d4af37] bg-[#141414] px-3 py-1.5 rounded-xl border border-[#2a2a2a]">
                        {selectedProperty.images.length} Perspectives Uploaded
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {selectedProperty.images.map((img, idx) => (
                        <div
                          key={img.id || idx}
                          onClick={() => setPreviewImage(img.url)}
                          className="group relative rounded-2xl overflow-hidden bg-[#111] border border-[#222] hover:border-[#d4af37] cursor-pointer transition-all shadow-md"
                        >
                          <img
                            src={img.url}
                            alt={img.angleName}
                            className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-3 flex flex-col justify-between">
                            <span className="self-start text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-black/70 text-[#d4af37] border border-[#d4af37]/30 backdrop-blur-sm">
                              {img.category}
                            </span>
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-white drop-shadow-sm">
                                {img.angleName}
                              </span>
                              <span className="p-1 rounded-lg bg-black/60 text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity">
                                <ZoomIn className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 3: LISTING SPECS & VALUATION */}
                {activeInspectorTab === 'overview' && (
                  <div className="space-y-4 text-xs">
                    <div className="p-4 bg-[#111] rounded-2xl border border-[#222] space-y-3">
                      <h4 className="font-bold text-[#f5f5f5] text-sm">Listing Marketing Description</h4>
                      <p className="text-[#a0a0a0] leading-relaxed whitespace-pre-line">
                        {selectedProperty.description}
                      </p>
                    </div>

                    <div className="p-4 bg-[#111] rounded-2xl border border-[#222] space-y-2">
                      <h4 className="font-bold text-[#d4af37] text-xs uppercase tracking-wider">Features & Amenities</h4>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {selectedProperty.amenities.map(a => (
                          <span key={a} className="px-2.5 py-1 bg-[#1a1a1a] text-[#ddd] rounded-xl border border-[#262626] text-xs">
                            ✓ {a}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-[#111] rounded-2xl border border-[#222] flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-xs text-[#f5f5f5]">Public Detail Page Simulation</h4>
                        <p className="text-[11px] text-[#777]">Preview how this property will appear to public buyers.</p>
                      </div>
                      <button
                        onClick={() => openPropertyDetail(selectedProperty)}
                        className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#252525] text-[#d4af37] font-bold text-xs rounded-xl border border-[#d4af37]/30 transition-colors flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open Public Modal
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* Sticky Admin Decision Action Bar */}
              <div className="p-4 border-t border-[#1f1f1f] bg-[#0c0c0c] flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="text-xs text-[#888]">
                  {selectedProperty.approvalStatus === 'approved' ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> This listing is verified and currently active on the public marketplace.
                    </span>
                  ) : selectedProperty.approvalStatus === 'rejected' ? (
                    <span className="text-red-400 font-bold flex items-center gap-1.5">
                      <XCircle className="w-4 h-4" /> Listing was rejected. Awaiting agent resubmission.
                    </span>
                  ) : (
                    <span className="text-amber-400 font-bold flex items-center gap-1.5">
                      <Clock className="w-4 h-4" /> Awaiting administrator decision before public publishing.
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setRevisionNote(`Please re-upload a clearer copy of the registered survey plan and include high-resolution interior kitchen photos.`);
                      setRevisionModalOpen(true);
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-colors flex items-center gap-1.5"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Request Revision
                  </button>

                  <button
                    onClick={() => {
                      setCustomRejectReason(rejectionPresets[0]);
                      setRejectModalOpen(true);
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 transition-colors flex items-center gap-1.5"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Reject Listing
                  </button>

                  <button
                    onClick={() => handleApprove(selectedProperty)}
                    className="px-5 py-2 rounded-xl text-xs font-extrabold text-black bg-[#d4af37] hover:bg-[#c5a028] shadow-lg shadow-[#d4af37]/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Approve & Publish Live
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center p-8 text-center text-[#777]">
              <p>Select a listing from the queue to view details and audit documents.</p>
            </div>
          )}

        </div>

      </div>

      {/* DOCUMENT PREVIEW MODAL */}
      {previewDoc && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in text-[#e0e0e0]">
          <div className="bg-[#0f0f0f] rounded-3xl border border-[#2a2a2a] w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-[#222] flex items-center justify-between bg-[#141414]">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-[#d4af37]" />
                <h4 className="text-xs font-bold text-white truncate max-w-md">{previewDoc.name}</h4>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="p-1.5 rounded-lg text-[#888] hover:text-white hover:bg-[#222]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Document Certificate Sheet Simulation */}
            <div className="p-6 overflow-y-auto flex-1 bg-[#121212] space-y-4">
              <div className="p-6 bg-[#0a0a0a] rounded-2xl border border-[#262626] font-mono text-xs space-y-4 relative overflow-hidden">
                <div className="absolute right-4 top-4 border-2 border-emerald-500/40 text-emerald-400 px-3 py-1 rounded text-[10px] uppercase font-bold tracking-widest rotate-12">
                  Official Record
                </div>

                <div className="border-b border-[#222] pb-3">
                  <span className="text-[10px] text-[#888] uppercase block">Government of Lagos State • Land Bureau</span>
                  <span className="text-sm font-bold text-[#d4af37] block mt-0.5">{previewDoc.name}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-[11px] text-[#aaa]">
                  <div>
                    <span className="text-[#666] block text-[9px] uppercase">Document Type</span>
                    <span className="text-white font-semibold">{previewDoc.type.toUpperCase()}</span>
                  </div>
                  <div>
                    <span className="text-[#666] block text-[9px] uppercase">Registry Serial Code</span>
                    <span className="text-[#d4af37] font-semibold">LA/2026/8940-C</span>
                  </div>
                  <div>
                    <span className="text-[#666] block text-[9px] uppercase">Filing Date</span>
                    <span className="text-white">{previewDoc.uploadedAt}</span>
                  </div>
                  <div>
                    <span className="text-[#666] block text-[9px] uppercase">Compliance Verification Status</span>
                    <span className={previewDoc.verified ? 'text-emerald-400 font-bold' : 'text-amber-400'}>
                      {previewDoc.verified ? 'CERTIFIED BY ADMINISTRATOR' : 'AWAITING VERIFICATION'}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-[#151515] rounded-xl border border-[#222] text-[11px] text-[#888]">
                  <p>Certified that the title instrument herein is entered into the land register of Lagos State pursuant to the Land Use Act.</p>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#222] bg-[#141414] flex items-center justify-between">
              <span className="text-xs text-[#777]">File size: {previewDoc.fileSize}</span>
              <button
                onClick={() => {
                  if (selectedProperty) {
                    verifyPropertyDocument(selectedProperty.id, previewDoc.id, !previewDoc.verified);
                  }
                  setPreviewDoc(null);
                }}
                className="px-4 py-2 bg-[#d4af37] text-black font-bold text-xs rounded-xl hover:bg-[#c5a028] transition-colors"
              >
                {previewDoc.verified ? 'Revoke Verification' : 'Stamp as Legally Verified'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FULL IMAGE ZOOM MODAL */}
      {previewImage && (
        <div
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md cursor-pointer animate-fade-in"
        >
          <div className="relative max-w-5xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl border border-[#333]">
            <img src={previewImage} alt="Zoomed inspection" className="w-full h-full object-contain" />
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/70 text-white hover:bg-black"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* REJECTION REASON MODAL */}
      {rejectModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in text-[#e0e0e0]">
          <div className="bg-[#0f0f0f] rounded-3xl border border-red-900/40 w-full max-w-lg p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-red-400">
                <XCircle className="w-5 h-5" />
                <h4 className="text-sm font-bold text-white">Specify Rejection Reason</h4>
              </div>
              <button onClick={() => setRejectModalOpen(false)} className="text-[#888] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#888]">
              Select a standard compliance reason or type custom feedback for the submitting agent:
            </p>

            <div className="space-y-2">
              {rejectionPresets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCustomRejectReason(preset)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs border transition-all ${
                    customRejectReason === preset
                      ? 'bg-red-500/15 border-red-500/50 text-red-200'
                      : 'bg-[#141414] border-[#222] text-[#888] hover:border-[#333] hover:text-[#bbb]'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>

            <div>
              <label className="text-[11px] font-bold text-[#888] block mb-1">Custom Feedback Note:</label>
              <textarea
                value={customRejectReason}
                onChange={e => setCustomRejectReason(e.target.value)}
                rows={3}
                className="w-full p-3 bg-[#141414] border border-[#2a2a2a] focus:border-red-500 rounded-xl text-xs text-white outline-none resize-none"
                placeholder="Describe specifically what documents or photos need correction..."
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setRejectModalOpen(false)}
                className="px-4 py-2 bg-[#1a1a1a] text-xs font-bold rounded-xl text-[#888] hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleRejectConfirm}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition-colors"
              >
                Confirm Rejection & Send Notice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REVISION REQUEST MODAL */}
      {revisionModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in text-[#e0e0e0]">
          <div className="bg-[#0f0f0f] rounded-3xl border border-amber-900/40 w-full max-w-lg p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-400">
                <AlertTriangle className="w-5 h-5" />
                <h4 className="text-sm font-bold text-white">Request Document / Photo Revision</h4>
              </div>
              <button onClick={() => setRevisionModalOpen(false)} className="text-[#888] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#888]">
              Ask the submitting agent to upload missing or clearer paperwork without rejecting the listing permanently:
            </p>

            <div>
              <label className="text-[11px] font-bold text-[#888] block mb-1">Revision Request Instructions:</label>
              <textarea
                value={revisionNote}
                onChange={e => setRevisionNote(e.target.value)}
                rows={4}
                className="w-full p-3 bg-[#141414] border border-[#2a2a2a] focus:border-amber-500 rounded-xl text-xs text-white outline-none resize-none"
                placeholder="e.g. Please re-upload certified survey plan page 2 and high-resolution master bedroom photos."
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setRevisionModalOpen(false)}
                className="px-4 py-2 bg-[#1a1a1a] text-xs font-bold rounded-xl text-[#888] hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleRevisionConfirm}
                className="px-4 py-2 bg-[#d4af37] text-black text-xs font-bold rounded-xl hover:bg-[#c5a028] transition-colors"
              >
                Transmit Revision Request
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
