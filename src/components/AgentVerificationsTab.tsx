import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AgentCredential, AgentCredentialType } from '../types';
import {
  ShieldCheck,
  Award,
  FileCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  User,
  Search,
  Filter,
  Eye,
  Building2,
  Calendar,
  Sparkles,
  ExternalLink,
  Phone,
  Mail,
  Check,
  X,
  PlusCircle,
  FileText
} from 'lucide-react';

const CREDENTIAL_TYPE_NAMES: Record<string, string> = {
  lasrera_license: 'LASRERA Practicing License',
  lasrera_cert: 'LASRERA Accreditation Certificate',
  niesv_membership: 'NIESV Professional Membership',
  niesv_seal: 'NIESV Practicing Seal & Certificate',
  cac_registration: 'CAC Incorporation Certificate',
  cac_incorporation: 'CAC Company Incorporation Certificate',
  scuml_certificate: 'SCUML AML/CFT Certificate',
  esvarbon_license: 'ESVARBON Registration Seal',
  professional_indemnity_insurance: 'Professional Indemnity Insurance',
  government_id: 'Official Government ID',
  tax_compliance: 'Tax Clearance Certificate',
  realtor_board: 'Realtor Association Board Membership'
};

export const AgentVerificationsTab: React.FC = () => {
  const {
    agentCredentials,
    approveAgentCredential,
    rejectAgentCredential,
    grantAgentVerifiedBadge,
    revokeAgentVerifiedBadge,
    simulateAgentCredentialSubmission,
    allUsers,
    properties,
    showToast
  } = useApp();

  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'verified' | 'rejected'>('pending');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCredId, setSelectedCredId] = useState<string | null>(null);

  // Rejection modal/form state
  const [showRejectBox, setShowRejectBox] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [customBadgeNumber, setCustomBadgeNumber] = useState('');

  // Filtered credentials list
  const filteredCredentials = agentCredentials.filter(cred => {
    const cType = cred.credentialType || cred.type || '';
    const cNum = cred.credentialNumber || cred.licenseNumber || '';
    const cBody = cred.issuingBody || cred.issuingAuthority || '';
    const matchesStatus = statusFilter === 'all' || cred.status === statusFilter;
    const matchesType = typeFilter === 'all' || cType === typeFilter;
    const matchesSearch =
      cred.agentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cred.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cNum.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cBody.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesType && matchesSearch;
  });

  const selectedCred = agentCredentials.find(c => c.id === selectedCredId) || filteredCredentials[0] || agentCredentials[0];

  // Associated agent user record
  const selectedAgentUser = allUsers.find(u => u.id === selectedCred?.agentId);
  const selectedAgentListings = properties.filter(
    p => p.agent.id === selectedCred?.agentId || p.submittedBy?.userId === selectedCred?.agentId
  );

  // High-level counts
  const totalCount = agentCredentials.length;
  const pendingCount = agentCredentials.filter(c => c.status === 'pending').length;
  const verifiedCount = agentCredentials.filter(c => c.status === 'verified').length;
  const rejectedCount = agentCredentials.filter(c => c.status === 'rejected').length;
  const totalVerifiedAgents = allUsers.filter(u => u.verifiedBadge).length;

  const handleApprove = (cred: AgentCredential) => {
    const badgeNum = customBadgeNumber.trim() || cred.credentialNumber || `LASRERA-GLD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    approveAgentCredential(cred.id, badgeNum);
    setShowRejectBox(false);
  };

  const handleReject = (cred: AgentCredential) => {
    if (!rejectionReason.trim()) {
      showToast("Reason Required", "Please provide a reason for requesting revision or rejecting this credential.", "alert");
      return;
    }
    rejectAgentCredential(cred.id, rejectionReason.trim());
    setRejectionReason('');
    setShowRejectBox(false);
  };

  return (
    <div className="space-y-8">
      
      {/* 1. TOP METRICS STRIP & SIMULATION TOOL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        <div className="p-5 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#888] uppercase tracking-wider">Pending Audit</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-serif font-bold text-amber-300 mt-2">
            {pendingCount}
          </p>
          <span className="text-[10px] text-[#777]">Awaiting admin validation</span>
        </div>

        <div className="p-5 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#888] uppercase tracking-wider">Verified Badges</span>
            <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
          </div>
          <p className="text-2xl font-serif font-bold text-[#d4af37] mt-2">
            {totalVerifiedAgents}
          </p>
          <span className="text-[10px] text-[#777]">Gold Shield Active Agents</span>
        </div>

        <div className="p-5 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#888] uppercase tracking-wider">Approved Docs</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-serif font-bold text-emerald-300 mt-2">
            {verifiedCount}
          </p>
          <span className="text-[10px] text-[#777]">Valid regulatory files</span>
        </div>

        <div className="p-5 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#888] uppercase tracking-wider">Revisions / Rejected</span>
            <XCircle className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-2xl font-serif font-bold text-rose-300 mt-2">
            {rejectedCount}
          </p>
          <span className="text-[10px] text-[#777]">Correction requested</span>
        </div>

        {/* Instant Demo Simulation Box */}
        <div className="p-5 bg-gradient-to-br from-[#171408] to-[#0f0d05] rounded-3xl border border-[#d4af37]/40 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-[#d4af37]">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Sandbox Tester</span>
            </div>
            <p className="text-[11px] text-[#bbb] mt-1">
              Simulate an agent uploading a new LASRERA credential.
            </p>
          </div>
          <button
            onClick={simulateAgentCredentialSubmission}
            className="mt-3 w-full py-2 bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Simulate Submission</span>
          </button>
        </div>

      </div>

      {/* 2. FILTER & SEARCH CONTROL BAR */}
      <div className="p-4 bg-[#0d0d0d] rounded-2xl border border-[#1f1f1f] flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Status Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              statusFilter === 'all'
                ? 'bg-[#d4af37] text-black shadow-md'
                : 'bg-[#141414] text-[#888] hover:text-[#e0e0e0] border border-[#222]'
            }`}
          >
            All ({totalCount})
          </button>

          <button
            onClick={() => setStatusFilter('pending')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              statusFilter === 'pending'
                ? 'bg-amber-500 text-black shadow-md'
                : 'bg-[#141414] text-amber-400 hover:bg-[#1a1a1a] border border-[#222]'
            }`}
          >
            <span>⏳ Pending</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/40 text-amber-200">
              {pendingCount}
            </span>
          </button>

          <button
            onClick={() => setStatusFilter('verified')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              statusFilter === 'verified'
                ? 'bg-emerald-500 text-black shadow-md'
                : 'bg-[#141414] text-emerald-400 hover:bg-[#1a1a1a] border border-[#222]'
            }`}
          >
            <span>✓ Verified</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/40 text-emerald-200">
              {verifiedCount}
            </span>
          </button>

          <button
            onClick={() => setStatusFilter('rejected')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              statusFilter === 'rejected'
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-[#141414] text-rose-400 hover:bg-[#1a1a1a] border border-[#222]'
            }`}
          >
            <span>❌ Rejected</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/40 text-rose-200">
              {rejectedCount}
            </span>
          </button>
        </div>

        {/* Type & Search input */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="p-2 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:border-[#d4af37] outline-none"
          >
            <option value="all">All Credential Types</option>
            {Object.entries(CREDENTIAL_TYPE_NAMES).map(([key, name]) => (
              <option key={key} value={key}>{name}</option>
            ))}
          </select>

          <div className="relative flex-1 md:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#888]" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search agent, reg #..."
              className="w-full pl-9 pr-3 py-2 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:border-[#d4af37] outline-none"
            />
          </div>
        </div>

      </div>

      {/* 3. MASTER-DETAIL TWO-COLUMN AUDIT LAYOUT */}
      {filteredCredentials.length === 0 ? (
        <div className="p-12 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] text-center space-y-3">
          <FileCheck className="w-10 h-10 text-[#666] mx-auto" />
          <h3 className="text-base font-serif font-bold text-[#e0e0e0]">No Credentials Match Selected Filters</h3>
          <p className="text-xs text-[#888]">Try switching filter tabs or click "Simulate Submission" above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT LIST COLUMN (5 COLS) */}
          <div className="lg:col-span-5 space-y-3 max-h-[850px] overflow-y-auto pr-1">
            {filteredCredentials.map(cred => {
              const isSelected = selectedCred?.id === cred.id;
              const typeName = CREDENTIAL_TYPE_NAMES[cred.credentialType] || cred.title;

              return (
                <div
                  key={cred.id}
                  onClick={() => {
                    setSelectedCredId(cred.id);
                    setShowRejectBox(false);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? 'bg-[#15130a] border-[#d4af37] shadow-xl ring-1 ring-[#d4af37]/40'
                      : 'bg-[#0d0d0d] border-[#1c1c1c] hover:border-[#333] hover:bg-[#121212]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={cred.agentAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                        alt={cred.agentName}
                        className="w-10 h-10 rounded-xl object-cover ring-1 ring-[#d4af37]/30 shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#f5f5f5] truncate">
                          {cred.agentName}
                        </h4>
                        <span className="text-[11px] text-[#d4af37] block truncate font-medium">
                          {cred.title}
                        </span>
                        <span className="text-[10px] text-[#777] font-mono block">
                          REG: {cred.credentialNumber}
                        </span>
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shrink-0 border ${
                      cred.status === 'verified'
                        ? 'bg-[#d4af37]/20 text-[#d4af37] border-[#d4af37]/40'
                        : cred.status === 'rejected'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                        : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                    }`}>
                      {cred.status === 'verified' ? '✓ Verified' : cred.status === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                    </span>

                  </div>

                  <div className="flex items-center justify-between text-[10px] text-[#777] pt-2 border-t border-[#1a1a1a]">
                    <span>
                      {(cred.issuingBody || cred.issuingAuthority || 'Regulatory Authority').substring(0, 32)}
                      {(cred.issuingBody || cred.issuingAuthority || '').length > 32 ? '...' : ''}
                    </span>
                    <span>{cred.submittedAt ? cred.submittedAt.split('T')[0] : 'Recent'}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT DETAIL & AUDIT COLUMN (7 COLS) */}
          {selectedCred && (
            <div className="lg:col-span-7 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] p-6 sm:p-8 space-y-6 shadow-2xl sticky top-24">
              
              {/* Header: Agent Dossier Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1f1f1f]">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={selectedCred.agentAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                      alt={selectedCred.agentName}
                      className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#d4af37]/50"
                    />
                    {selectedAgentUser?.verifiedBadge && (
                      <span className="absolute -bottom-1 -right-1 p-1 bg-[#d4af37] text-black rounded-full shadow-md" title="Gold Shield Active">
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-serif font-bold text-[#f5f5f5]">
                        {selectedCred.agentName}
                      </h3>
                      {selectedAgentUser?.verifiedBadge && (
                        <span className="px-2 py-0.5 rounded-full bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 text-[10px] font-bold">
                          GOLD SHIELD AGENT
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[#888] mt-0.5">
                      <span>{selectedCred.agentEmail}</span>
                      <span>•</span>
                      <span>{selectedAgentListings.length} Active Listings</span>
                    </div>
                  </div>
                </div>

                {/* Direct Badge Override Button */}
                <div>
                  {selectedAgentUser?.verifiedBadge ? (
                    <button
                      onClick={() => revokeAgentVerifiedBadge(selectedCred.agentId)}
                      className="px-3 py-1.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/40 text-xs font-bold rounded-xl transition-colors"
                    >
                      Revoke Gold Badge
                    </button>
                  ) : (
                    <button
                      onClick={() => grantAgentVerifiedBadge(selectedCred.agentId, selectedCred.credentialNumber)}
                      className="px-3 py-1.5 bg-[#d4af37]/20 hover:bg-[#d4af37]/30 text-[#d4af37] border border-[#d4af37]/40 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Grant Gold Badge</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Document Certificate Image Preview */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#888] uppercase tracking-wider">
                  <span>Submitted Certificate Document Preview</span>
                  <span className="text-[#d4af37]">{selectedCred.fileName}</span>
                </div>

                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[#262626] bg-[#050505] group">
                  <img
                    src={selectedCred.fileUrl || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80'}
                    alt={selectedCred.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-4">
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-bold text-[#d4af37] bg-black/70 px-2 py-0.5 rounded border border-[#d4af37]/30">
                        {selectedCred.credentialNumber}
                      </span>
                      <h4 className="text-sm font-bold text-white font-serif">{selectedCred.title}</h4>
                      <p className="text-[11px] text-[#aaa]">{selectedCred.issuingBody}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Regulatory Audit Specs Table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#141414] rounded-2xl border border-[#222]">
                <div>
                  <span className="text-[10px] font-bold text-[#888] uppercase block">Credential Type</span>
                  <span className="text-xs font-bold text-[#e0e0e0]">
                    {(selectedCred.credentialType && CREDENTIAL_TYPE_NAMES[selectedCred.credentialType]) || selectedCred.title}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#888] uppercase block">License / Reg Number</span>
                  <span className="text-xs font-mono font-bold text-[#d4af37]">
                    {selectedCred.credentialNumber}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#888] uppercase block">Issuing Authority</span>
                  <span className="text-xs text-[#bbb]">{selectedCred.issuingBody}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#888] uppercase block">Validity Period</span>
                  <span className="text-xs text-[#bbb]">
                    {selectedCred.issueDate || '2026-01-01'} to {selectedCred.expiryDate || '2027-01-01'}
                  </span>
                </div>
              </div>

              {/* Submitter Notes */}
              {selectedCred.notes && (
                <div className="p-3 bg-[#121212] rounded-xl border border-[#222] text-xs text-[#aaa]">
                  <strong className="text-[#e0e0e0]">Agent Remark:</strong> "{selectedCred.notes}"
                </div>
              )}

              {/* Regulatory Compliance Checklist */}
              <div className="p-4 bg-[#121212] rounded-2xl border border-[#1f1f1f] space-y-2">
                <span className="text-[11px] font-bold text-[#d4af37] uppercase tracking-wider block">
                  Compliance Verification Criteria:
                </span>
                <div className="space-y-1.5 text-xs text-[#aaa]">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Cross-referenced against LASRERA official register database</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>NIESV / Professional association charter standing confirmed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>EFCC / SCUML anti-money laundering compliance active</span>
                  </div>
                </div>
              </div>

              {/* Rejection Form Box if open */}
              {showRejectBox && (
                <div className="p-4 bg-rose-950/30 border border-rose-800/50 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2 text-rose-400">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-xs font-bold">Specify Reason for Rejection / Revision</span>
                  </div>
                  <textarea
                    rows={2}
                    value={rejectionReason}
                    onChange={e => setRejectionReason(e.target.value)}
                    placeholder="e.g. Expired license certificate. Please upload 2026 renewed LASRERA practicing license."
                    className="w-full p-2.5 bg-[#0a0a0a] border border-rose-800/40 rounded-xl text-xs text-rose-100 outline-none"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => setShowRejectBox(false)}
                      className="px-3 py-1 bg-[#141414] text-[#888] text-xs rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleReject(selectedCred)}
                      className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-lg"
                    >
                      Confirm Rejection
                    </button>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#1f1f1f]">
                <div className="text-xs text-[#888]">
                  Status:{' '}
                  <strong className={`uppercase ${
                    selectedCred.status === 'verified' ? 'text-emerald-400' : selectedCred.status === 'rejected' ? 'text-rose-400' : 'text-amber-400'
                  }`}>
                    {selectedCred.status}
                  </strong>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  {!showRejectBox && (
                    <button
                      onClick={() => setShowRejectBox(true)}
                      className="flex-1 sm:flex-initial px-4 py-2.5 bg-[#170a0a] hover:bg-[#251010] text-rose-400 border border-rose-900/50 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <X className="w-4 h-4" />
                      <span>Request Revision</span>
                    </button>
                  )}

                  <button
                    onClick={() => handleApprove(selectedCred)}
                    className="flex-1 sm:flex-initial px-6 py-2.5 bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Approve & Grant Gold Shield</span>
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};
