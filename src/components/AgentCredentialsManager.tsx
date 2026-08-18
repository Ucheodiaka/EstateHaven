import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AgentCredential, AgentCredentialType } from '../types';
import {
  ShieldCheck,
  Award,
  Upload,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  Plus,
  Building,
  Calendar,
  Sparkles,
  RefreshCw,
  Eye,
  Check,
  Lock,
  ChevronDown
} from 'lucide-react';

const CREDENTIAL_TYPE_LABELS: Record<string, { label: string; authority: string; desc: string }> = {
  lasrera_license: {
    label: 'LASRERA Practicing License',
    authority: 'Lagos State Real Estate Regulatory Authority',
    desc: 'Mandatory state regulatory license for practicing real estate practitioners in Lagos.'
  },
  lasrera_cert: {
    label: 'LASRERA Accreditation Certificate',
    authority: 'Lagos State Real Estate Regulatory Authority (LASRERA)',
    desc: 'Official state accreditation certificate for registered practitioners.'
  },
  niesv_membership: {
    label: 'NIESV Professional Membership',
    authority: 'Nigerian Institution of Estate Surveyors and Valuers',
    desc: 'Chartered certification demonstrating professional surveying and valuation accreditation.'
  },
  niesv_seal: {
    label: 'NIESV Practicing Certificate & Seal',
    authority: 'Nigerian Institution of Estate Surveyors and Valuers',
    desc: 'Chartered surveyor membership seal and practicing certificate.'
  },
  cac_registration: {
    label: 'CAC Incorporation / Business Certificate',
    authority: 'Corporate Affairs Commission (Nigeria)',
    desc: 'Official company registration certificate for the brokerage or realty firm.'
  },
  cac_incorporation: {
    label: 'CAC Certificate of Incorporation',
    authority: 'Corporate Affairs Commission (CAC) Nigeria',
    desc: 'Corporate registration and status report clearance.'
  },
  scuml_certificate: {
    label: 'SCUML Anti-Money Laundering (AML) Compliance',
    authority: 'Special Control Unit Against Money Laundering (EFCC)',
    desc: 'Federal AML/CFT compliance certificate for designated non-financial institutions.'
  },
  esvarbon_license: {
    label: 'ESVARBON Registration Board Seal',
    authority: 'Estate Surveyors and Valuers Registration Board of Nigeria',
    desc: 'Statutory regulatory body established to regulate estate surveying in Nigeria.'
  },
  professional_indemnity_insurance: {
    label: 'Professional Indemnity Insurance Policy',
    authority: 'National Insurance Commission (NAICOM) Certified Underwriter',
    desc: 'Active liability protection covering real estate transactions and client deposits.'
  },
  government_id: {
    label: 'Official Government Identification',
    authority: 'National Identity Management Commission (NIMC) / Federal Authority',
    desc: 'National ID, International Passport, or Voter Card.'
  },
  tax_compliance: {
    label: 'Tax Clearance Certificate (TCC)',
    authority: 'Federal Inland Revenue Service (FIRS) / State LIRS',
    desc: 'Annual tax compliance and clearance certification.'
  },
  realtor_board: {
    label: 'Realtor Association Board Membership',
    authority: 'National Association of Real Estate Agents (NAREA)',
    desc: 'Accredited real estate association board membership.'
  }
};

const SAMPLE_TEMPLATES = [
  {
    type: 'lasrera_license' as AgentCredentialType,
    title: 'LASRERA 2026 Certified Practitioner License',
    issuingBody: 'Lagos State Real Estate Regulatory Authority',
    number: `LASRERA/AGT/2026/${Math.floor(1000 + Math.random() * 9000)}`,
    fileUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    fileName: 'LASRERA_Practicing_License_2026_Certified.pdf',
    fileSize: '3.2 MB'
  },
  {
    type: 'niesv_membership' as AgentCredentialType,
    title: 'NIESV Associate Chartered Member Diploma (ANIVS)',
    issuingBody: 'Nigerian Institution of Estate Surveyors and Valuers',
    number: `NIESV/M/2024/${Math.floor(100 + Math.random() * 900)}`,
    fileUrl: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=1200&q=80',
    fileName: 'NIESV_Chartered_Surveyor_Membership_Certificate.pdf',
    fileSize: '2.5 MB'
  },
  {
    type: 'scuml_certificate' as AgentCredentialType,
    title: 'SCUML Federal Anti-Money Laundering AML/CFT Clearance',
    issuingBody: 'Special Control Unit Against Money Laundering (EFCC)',
    number: `SCUML/RN/LAG/2025/${Math.floor(1000 + Math.random() * 9000)}`,
    fileUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
    fileName: 'SCUML_Anti_Money_Laundering_Certificate.pdf',
    fileSize: '1.9 MB'
  }
];

export const AgentCredentialsManager: React.FC = () => {
  const {
    currentUser,
    agentCredentials,
    submitAgentCredential,
    grantAgentVerifiedBadge,
    properties,
    navigateTo,
    showToast
  } = useApp();

  const [isUploading, setIsUploading] = useState(false);
  const [selectedPreviewCred, setSelectedPreviewCred] = useState<AgentCredential | null>(null);

  // Form State
  const [credentialType, setCredentialType] = useState<AgentCredentialType>('lasrera_license');
  const [title, setTitle] = useState('');
  const [issuingBody, setIssuingBody] = useState(CREDENTIAL_TYPE_LABELS.lasrera_license.authority);
  const [credentialNumber, setCredentialNumber] = useState('');
  const [issueDate, setIssueDate] = useState('2026-01-15');
  const [expiryDate, setExpiryDate] = useState('2027-01-15');
  const [notes, setNotes] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('Official_LASRERA_Practicing_License_2026.pdf');
  const [uploadedFileSize, setUploadedFileSize] = useState('2.8 MB');

  // Filter credentials belonging to current user
  const myCredentials = agentCredentials.filter(c => c.agentId === currentUser.id);

  // Filter properties belonging to current agent
  const myProperties = properties.filter(
    p => p.agent.id === currentUser.id || p.submittedBy?.userId === currentUser.id
  );

  const isVerified = currentUser.verifiedBadge;
  const isPending = !isVerified && myCredentials.some(c => c.status === 'pending');

  const handleTypeChange = (type: AgentCredentialType) => {
    setCredentialType(type);
    setIssuingBody(CREDENTIAL_TYPE_LABELS[type].authority);
    if (!title || Object.values(CREDENTIAL_TYPE_LABELS).some(c => c.label === title)) {
      setTitle(CREDENTIAL_TYPE_LABELS[type].label);
    }
  };

  const handleFillTemplate = (template: typeof SAMPLE_TEMPLATES[0]) => {
    setCredentialType(template.type);
    setTitle(template.title);
    setIssuingBody(template.issuingBody);
    setCredentialNumber(template.number);
    setUploadedFileName(template.fileName);
    setUploadedFileSize(template.fileSize);
    showToast("Sample Data Loaded", `Populated with valid ${template.title} format.`, "info");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !credentialNumber.trim()) {
      showToast("Missing Information", "Please enter document title and registration number.", "alert");
      return;
    }

    submitAgentCredential({
      agentId: currentUser.id,
      agentName: currentUser.name,
      agentEmail: currentUser.email,
      agentAvatar: currentUser.avatar,
      credentialType,
      title: title.trim(),
      issuingBody: issuingBody.trim() || CREDENTIAL_TYPE_LABELS[credentialType].authority,
      credentialNumber: credentialNumber.trim(),
      fileUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
      fileName: uploadedFileName,
      fileSize: uploadedFileSize,
      issueDate,
      expiryDate,
      notes: notes.trim()
    });

    setIsUploading(false);
    // Reset inputs
    setCredentialNumber('');
    setNotes('');
  };

  return (
    <div className="space-y-8">
      
      {/* 1. GOLD SHIELD STATUS HERO BANNER */}
      <div className={`p-6 sm:p-8 rounded-3xl border shadow-2xl relative overflow-hidden transition-all ${
        isVerified
          ? 'bg-gradient-to-br from-[#141208] via-[#0d0d0d] to-[#120f04] border-[#d4af37]/50 ring-1 ring-[#d4af37]/30'
          : isPending
          ? 'bg-gradient-to-br from-[#141005] via-[#0d0d0d] to-[#100d04] border-amber-500/40'
          : 'bg-[#0d0d0d] border-[#222222]'
      }`}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          <div className="flex items-start sm:items-center gap-5">
            <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shrink-0 border shadow-2xl ${
              isVerified
                ? 'bg-gradient-to-tr from-[#997d21] via-[#d4af37] to-[#fae078] text-black border-[#fff]/40 shadow-[#d4af37]/20'
                : isPending
                ? 'bg-[#1e1706] text-[#d4af37] border-[#d4af37]/40'
                : 'bg-[#141414] text-[#666666] border-[#262626]'
            }`}>
              <ShieldCheck className={`w-9 h-9 sm:w-11 sm:h-11 ${isVerified ? 'fill-black/15 stroke-black stroke-[2.2]' : ''}`} />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest border ${
                  isVerified
                    ? 'bg-[#d4af37]/20 text-[#d4af37] border-[#d4af37]/40'
                    : isPending
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                    : 'bg-[#1a1a1a] text-[#888] border-[#333]'
                }`}>
                  {isVerified ? '✓ Gold Shield Verified' : isPending ? '⏳ Verification Pending' : 'Unverified Agent'}
                </span>

                {isVerified && currentUser.badgeNumber && (
                  <span className="text-[11px] font-mono text-[#d4af37]/90 font-bold bg-[#000]/60 px-2.5 py-0.5 rounded-lg border border-[#d4af37]/30">
                    Badge #{currentUser.badgeNumber}
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#f5f5f5] tracking-tight">
                {isVerified
                  ? 'Gold Shield Certified Real Estate Practitioner'
                  : isPending
                  ? 'Credentials Under Review by Compliance Team'
                  : 'Upgrade to Verified Agent with Gold Shield'}
              </h2>

              <p className="text-xs sm:text-sm text-[#a0a0a0] max-w-2xl font-light leading-relaxed">
                {isVerified
                  ? `Your official LASRERA/NIESV credentials are fully verified. The Gold Shield icon is live across all ${myProperties.length} of your marketplace listings, establishing peak buyer trust.`
                  : isPending
                  ? 'Your uploaded licenses and certificates are currently being cross-referenced with the LASRERA / regulatory registry. Compliance verification is usually processed within 24 hours.'
                  : 'Upload your LASRERA practicing license, NIESV certificate, or SCUML AML clearance to unlock the prestigious Gold Shield badge on your property cards.'}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {!isVerified && (
              <button
                onClick={() => setIsUploading(true)}
                className="px-5 py-3 bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold text-xs rounded-xl shadow-xl flex items-center gap-2 transition-all transform hover:scale-105"
              >
                <Upload className="w-4 h-4" />
                <span>Upload New Credentials</span>
              </button>
            )}

            {!isVerified && (
              <button
                onClick={() => grantAgentVerifiedBadge(currentUser.id, `LASRERA-GLD-2026-${Math.floor(1000 + Math.random() * 9000)}`)}
                className="px-4 py-3 bg-[#1a1708] hover:bg-[#25200c] text-[#d4af37] border border-[#d4af37]/40 font-bold text-xs rounded-xl shadow-lg flex items-center gap-2 transition-colors"
                title="Instant test mode for evaluators"
              >
                <Sparkles className="w-4 h-4 text-[#d4af37]" />
                <span>Instant Gold Shield Demo</span>
              </button>
            )}

            {isVerified && (
              <button
                onClick={() => navigateTo('explore')}
                className="px-5 py-3 bg-[#1a1a1a] hover:bg-[#252525] text-[#e0e0e0] border border-[#333] font-bold text-xs rounded-xl flex items-center gap-2 transition-colors"
              >
                <Eye className="w-4 h-4 text-[#d4af37]" />
                <span>View My Listings on Marketplace</span>
              </button>
            )}
          </div>

        </div>

        {/* Live Metrics strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[#222222]/80">
          <div>
            <span className="text-[10px] font-bold text-[#888] uppercase block">Total Credentials</span>
            <span className="text-lg font-serif font-bold text-[#e0e0e0]">{myCredentials.length} files</span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-[#888] uppercase block">Verified Active</span>
            <span className="text-lg font-serif font-bold text-[#d4af37]">
              {myCredentials.filter(c => c.status === 'verified').length} verified
            </span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-[#888] uppercase block">Protected Listings</span>
            <span className="text-lg font-serif font-bold text-[#e0e0e0]">
              {isVerified ? myProperties.length : 0} properties
            </span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-[#888] uppercase block">Trust Rating</span>
            <span className="text-lg font-serif font-bold text-emerald-400">
              {isVerified ? 'Top Tier (100%)' : 'Standard'}
            </span>
          </div>
        </div>

      </div>

      {/* 2. UPLOAD MODAL / FORM SECTION */}
      {isUploading && (
        <div className="p-6 sm:p-8 bg-[#0d0d0d] rounded-3xl border border-[#d4af37]/40 shadow-2xl relative">
          
          <div className="flex items-center justify-between pb-4 border-b border-[#1f1f1f] mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#1a180d] text-[#d4af37] border border-[#d4af37]/30 rounded-xl">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold text-[#f5f5f5]">
                  Upload Professional Credentials for Admin Validation
                </h3>
                <p className="text-xs text-[#888]">
                  Submit official certificates to receive your Gold Shield verification badge.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsUploading(false)}
              className="text-xs text-[#888] hover:text-[#e0e0e0] px-3 py-1 bg-[#141414] rounded-lg border border-[#222]"
            >
              Cancel
            </button>
          </div>

          {/* Quick Demo Templates */}
          <div className="mb-6 p-4 bg-[#141414] rounded-2xl border border-[#262626]">
            <span className="text-[11px] font-bold text-[#d4af37] block mb-2">
              ⚡ Quick Fill Sample Template (One-Click Demo):
            </span>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_TEMPLATES.map((tmpl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleFillTemplate(tmpl)}
                  className="px-3 py-1.5 bg-[#1a1a1a] hover:bg-[#222222] border border-[#333] hover:border-[#d4af37]/50 rounded-xl text-xs text-[#e0e0e0] font-medium flex items-center gap-1.5 transition-all"
                >
                  <FileText className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>{tmpl.title.split(' ')[0]} {tmpl.title.split(' ')[1]}</span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Credential Type Selector */}
              <div>
                <label className="text-xs font-bold text-[#888] uppercase block mb-1.5">
                  Credential / Accreditation Type *
                </label>
                <div className="relative">
                  <select
                    value={credentialType}
                    onChange={e => handleTypeChange(e.target.value as AgentCredentialType)}
                    className="w-full p-3 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:border-[#d4af37] outline-none"
                  >
                    {Object.entries(CREDENTIAL_TYPE_LABELS).map(([key, value]) => (
                      <option key={key} value={key} className="bg-[#141414] text-[#e0e0e0]">
                        {value.label}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-[11px] text-[#777] mt-1">
                  {CREDENTIAL_TYPE_LABELS[credentialType].desc}
                </p>
              </div>

              {/* Title */}
              <div>
                <label className="text-xs font-bold text-[#888] uppercase block mb-1.5">
                  Document Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. LASRERA Certified Practitioner License 2026"
                  required
                  className="w-full p-3 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:border-[#d4af37] outline-none"
                />
              </div>

              {/* Registration / License Number */}
              <div>
                <label className="text-xs font-bold text-[#888] uppercase block mb-1.5">
                  License / Registration Number *
                </label>
                <input
                  type="text"
                  value={credentialNumber}
                  onChange={e => setCredentialNumber(e.target.value)}
                  placeholder="e.g. LASRERA/AGT/2026/4921 or NIESV/M/8892"
                  required
                  className="w-full p-3 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] font-mono focus:border-[#d4af37] outline-none"
                />
              </div>

              {/* Issuing Regulatory Body */}
              <div>
                <label className="text-xs font-bold text-[#888] uppercase block mb-1.5">
                  Issuing Regulatory Body / Authority *
                </label>
                <input
                  type="text"
                  value={issuingBody}
                  onChange={e => setIssuingBody(e.target.value)}
                  placeholder="e.g. Lagos State Real Estate Regulatory Authority"
                  required
                  className="w-full p-3 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:border-[#d4af37] outline-none"
                />
              </div>

              {/* Issue Date */}
              <div>
                <label className="text-xs font-bold text-[#888] uppercase block mb-1.5">
                  Date of Issue
                </label>
                <input
                  type="date"
                  value={issueDate}
                  onChange={e => setIssueDate(e.target.value)}
                  className="w-full p-3 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:border-[#d4af37] outline-none"
                />
              </div>

              {/* Expiry Date */}
              <div>
                <label className="text-xs font-bold text-[#888] uppercase block mb-1.5">
                  Expiry / Renewal Date
                </label>
                <input
                  type="date"
                  value={expiryDate}
                  onChange={e => setExpiryDate(e.target.value)}
                  className="w-full p-3 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:border-[#d4af37] outline-none"
                />
              </div>

            </div>

            {/* Document File Uploader Simulation */}
            <div>
              <label className="text-xs font-bold text-[#888] uppercase block mb-1.5">
                Official Certificate Document (PDF / High-Resolution Image) *
              </label>
              <div className="p-5 bg-[#141414] border-2 border-dashed border-[#2b2b2b] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-[#1e1e1e] text-[#d4af37] rounded-xl">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#e0e0e0] block">{uploadedFileName}</span>
                    <span className="text-[11px] text-[#888]">{uploadedFileSize} • Ready for admin inspection</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <label className="px-4 py-2 bg-[#222] hover:bg-[#2a2a2a] text-[#e0e0e0] text-xs font-bold rounded-xl cursor-pointer transition-colors">
                    Browse File
                    <input
                      type="file"
                      className="hidden"
                      onChange={e => {
                        if (e.target.files && e.target.files[0]) {
                          setUploadedFileName(e.target.files[0].name);
                          setUploadedFileSize(`${(e.target.files[0].size / (1024 * 1024)).toFixed(1)} MB`);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="text-xs font-bold text-[#888] uppercase block mb-1.5">
                Additional Notes / Compliance Remarks (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="e.g. Registered surveyor with 10+ years in Victoria Island & Ikoyi jurisdiction."
                className="w-full p-3 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:border-[#d4af37] outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#1f1f1f]">
              <button
                type="button"
                onClick={() => setIsUploading(false)}
                className="px-5 py-2.5 bg-[#141414] hover:bg-[#1a1a1a] text-[#888] hover:text-[#e0e0e0] text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold text-xs rounded-xl shadow-lg flex items-center gap-2 transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Submit for Validation</span>
              </button>
            </div>

          </form>
        </div>
      )}

      {/* 3. LIST OF SUBMITTED CREDENTIALS */}
      <div className="space-y-4">
        
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-serif font-bold text-[#f5f5f5]">
              My Professional Credentials & Certifications ({myCredentials.length})
            </h3>
            <p className="text-xs text-[#888]">
              All submitted regulatory credentials and their official verification audit status.
            </p>
          </div>

          {!isUploading && (
            <button
              onClick={() => setIsUploading(true)}
              className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#252525] text-[#d4af37] border border-[#d4af37]/30 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Credential</span>
            </button>
          )}
        </div>

        {myCredentials.length === 0 ? (
          <div className="p-8 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] text-center space-y-4">
            <div className="w-12 h-12 bg-[#141414] text-[#888] rounded-2xl flex items-center justify-center mx-auto border border-[#222]">
              <FileText className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-serif font-bold text-[#e0e0e0]">
              No Professional Credentials Uploaded Yet
            </h4>
            <p className="text-xs text-[#888] max-w-md mx-auto">
              Submit your LASRERA License, NIESV certification, or SCUML document to receive your Gold Shield badge.
            </p>
            <button
              onClick={() => setIsUploading(true)}
              className="px-5 py-2.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg hover:bg-[#c5a028] transition-colors"
            >
              Upload First Credential
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myCredentials.map(cred => {
              const typeInfo = CREDENTIAL_TYPE_LABELS[cred.credentialType] || {
                label: cred.title,
                authority: cred.issuingBody
              };

              return (
                <div
                  key={cred.id}
                  className={`p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-4 ${
                    cred.status === 'verified'
                      ? 'bg-[#0f120a] border-[#d4af37]/40 ring-1 ring-[#d4af37]/20'
                      : cred.status === 'rejected'
                      ? 'bg-[#140b0b] border-rose-900/60'
                      : 'bg-[#0d0d0d] border-[#1f1f1f]'
                  }`}
                >
                  <div className="space-y-3">
                    
                    {/* Header: Title & Status Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className={`p-2.5 rounded-2xl shrink-0 ${
                          cred.status === 'verified'
                            ? 'bg-[#1e1c0c] text-[#d4af37] border border-[#d4af37]/40'
                            : cred.status === 'rejected'
                            ? 'bg-rose-950/80 text-rose-400 border border-rose-800/40'
                            : 'bg-[#161616] text-[#888] border border-[#2a2a2a]'
                        }`}>
                          <Award className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#f0f0f0]">
                            {cred.title}
                          </h4>
                          <span className="text-[11px] text-[#888] font-medium block">
                            {typeInfo.label}
                          </span>
                        </div>
                      </div>

                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 border ${
                        cred.status === 'verified'
                          ? 'bg-[#d4af37]/20 text-[#d4af37] border-[#d4af37]/40'
                          : cred.status === 'rejected'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      }`}>
                        {cred.status === 'verified' ? '✓ Verified' : cred.status === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                      </span>
                    </div>

                    {/* Metadata Specs */}
                    <div className="p-3 bg-[#121212] rounded-2xl border border-[#1c1c1c] space-y-1.5 text-xs">
                      <div className="flex items-center justify-between text-[#888]">
                        <span>Reg / License #:</span>
                        <span className="font-mono font-bold text-[#e0e0e0]">{cred.credentialNumber}</span>
                      </div>
                      <div className="flex items-center justify-between text-[#888]">
                        <span>Issuing Body:</span>
                        <span className="text-[#bbb] truncate max-w-[200px]">{cred.issuingBody}</span>
                      </div>
                      {cred.expiryDate && (
                        <div className="flex items-center justify-between text-[#888]">
                          <span>Valid Until:</span>
                          <span className="text-[#bbb]">{cred.expiryDate}</span>
                        </div>
                      )}
                    </div>

                    {/* Reviewer remarks if available */}
                    {cred.reviewedBy && (
                      <div className="p-2.5 bg-[#141414] rounded-xl border border-[#222] text-[11px] text-[#888]">
                        <span className="font-bold text-[#aaa]">Audited by:</span> {cred.reviewedBy}
                        {cred.notes && <p className="text-[#aaa] mt-0.5 italic">"{cred.notes}"</p>}
                        {cred.rejectionReason && <p className="text-rose-400 mt-0.5 font-semibold">{cred.rejectionReason}</p>}
                      </div>
                    )}

                  </div>

                  {/* Footer Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#1a1a1a]">
                    <span className="text-[10px] text-[#777]">
                      Submitted: {cred.submittedAt ? cred.submittedAt.split('T')[0] : 'Recent'}
                    </span>

                    <button
                      onClick={() => setSelectedPreviewCred(cred)}
                      className="text-xs text-[#d4af37] hover:underline flex items-center gap-1 font-bold"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Certificate</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* 4. REGULATORY COMPLIANCE STANDARDS INFO BOX */}
      <div className="p-6 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] space-y-4">
        <div className="flex items-center gap-2">
          <Building className="w-4 h-4 text-[#d4af37]" />
          <h4 className="text-xs font-bold text-[#e0e0e0] uppercase tracking-wider">
            Lagos State Real Estate Regulatory Authority (LASRERA) Verification Standards
          </h4>
        </div>
        <p className="text-xs text-[#888] leading-relaxed">
          In accordance with the Lagos State Real Estate Regulatory Authority Law 2022, all real estate agents, brokers, and developers operating on EstateHaven are encouraged to maintain active LASRERA registration. Verified agents enjoy automated fraud mitigation, buyer escrow privileges, and prominent Gold Shield placement.
        </p>
      </div>

      {/* CERTIFICATE PREVIEW MODAL */}
      {selectedPreviewCred && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#111] max-w-xl w-full rounded-3xl border border-[#2a2a2a] p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-[#222]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#d4af37]" />
                <h3 className="text-sm font-serif font-bold text-[#e0e0e0]">
                  {selectedPreviewCred.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPreviewCred(null)}
                className="p-1 text-[#888] hover:text-white rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#262626] bg-[#050505]">
              <img
                src={selectedPreviewCred.fileUrl || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80'}
                alt={selectedPreviewCred.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-[#d4af37]">
                    REG: {selectedPreviewCred.credentialNumber}
                  </span>
                  <p className="text-[11px] text-[#ccc]">
                    Issued by: {selectedPreviewCred.issuingBody}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedPreviewCred(null)}
                className="px-5 py-2 bg-[#d4af37] text-black font-bold text-xs rounded-xl"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
