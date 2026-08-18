import React, { useState } from 'react';
import { Property, PropertyDocument } from '../types';
import {
  X,
  ShieldCheck,
  FileCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Download,
  Printer,
  ZoomIn,
  ZoomOut,
  Maximize2,
  FileText,
  Building,
  MapPin,
  Calendar,
  Check,
  ExternalLink,
  ChevronRight,
  ShieldAlert,
  Award,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

interface PropertyDocumentViewerModalProps {
  property: Property;
  document: PropertyDocument;
  isOpen: boolean;
  onClose: () => void;
  onVerifyDocument: (propertyId: string, documentId: string, verified: boolean) => void;
  onApproveListing: (propertyId: string) => void;
  onRejectListing: (propertyId: string, reason: string) => void;
  onRequestRevision: (propertyId: string, notes: string) => void;
}

export const PropertyDocumentViewerModal: React.FC<PropertyDocumentViewerModalProps> = ({
  property,
  document,
  isOpen,
  onClose,
  onVerifyDocument,
  onApproveListing,
  onRejectListing,
  onRequestRevision
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [showRejectBox, setShowRejectBox] = useState(false);
  const [showRevisionBox, setShowRevisionBox] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [revisionNotes, setRevisionNotes] = useState('');
  const [activeDocIndex, setActiveDocIndex] = useState(() => {
    const idx = property.documents?.findIndex(d => d.id === document.id);
    return idx !== undefined && idx >= 0 ? idx : 0;
  });

  if (!isOpen) return null;

  const currentDoc = property.documents && property.documents[activeDocIndex]
    ? property.documents[activeDocIndex]
    : document;

  const totalDocs = property.documents?.length || 1;

  const handleNextDoc = () => {
    if (property.documents && activeDocIndex < property.documents.length - 1) {
      setActiveDocIndex(activeDocIndex + 1);
    }
  };

  const handlePrevDoc = () => {
    if (property.documents && activeDocIndex > 0) {
      setActiveDocIndex(activeDocIndex - 1);
    }
  };

  const handleConfirmReject = () => {
    if (!rejectReason.trim()) return;
    onRejectListing(property.id, rejectReason.trim());
    setShowRejectBox(false);
    onClose();
  };

  const handleConfirmRevision = () => {
    if (!revisionNotes.trim()) return;
    onRequestRevision(property.id, revisionNotes.trim());
    setShowRevisionBox(false);
    onClose();
  };

  const handleConfirmApprove = () => {
    onApproveListing(property.id);
    onClose();
  };

  // Mock metadata based on document type
  const isCofO = currentDoc.type === 'c_of_o' || currentDoc.name.toLowerCase().includes('certificate of occupancy');
  const isSurvey = currentDoc.type === 'survey_plan' || currentDoc.name.toLowerCase().includes('survey');
  const isDeed = currentDoc.type === 'deed_of_assignment' || currentDoc.name.toLowerCase().includes('deed');
  const isPermit = currentDoc.type === 'building_permit' || currentDoc.name.toLowerCase().includes('permit') || currentDoc.name.toLowerCase().includes('laspppa');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-6xl h-[92vh] bg-[#0c0c0c] border border-[#262626] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-left">
        
        {/* TOP MODAL NAVIGATION & CONTROLS */}
        <div className="px-6 py-4 bg-[#121212] border-b border-[#222] flex items-center justify-between gap-4 shrink-0">
          
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#8c7320] flex items-center justify-center text-black shadow-md shrink-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#d4af37] bg-[#d4af37]/10 px-2.5 py-0.5 rounded-full border border-[#d4af37]/30">
                  {currentDoc.type.replace(/_/g, ' ')}
                </span>
                {currentDoc.verified ? (
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified & Stamped
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Awaiting Audit
                  </span>
                )}
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#f5f5f5] truncate mt-0.5">
                {currentDoc.name}
              </h3>
              <p className="text-[11px] text-[#888] truncate">
                Attached to: <strong className="text-[#e0e0e0]">{property.title}</strong> ({property.address}, {property.city})
              </p>
            </div>
          </div>

          {/* Quick Doc switcher & Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {totalDocs > 1 && (
              <div className="hidden sm:flex items-center gap-1 bg-[#181818] p-1 rounded-xl border border-[#2a2a2a] mr-2">
                <button
                  onClick={handlePrevDoc}
                  disabled={activeDocIndex === 0}
                  className="p-1.5 rounded-lg text-[#888] hover:text-[#eee] disabled:opacity-30 disabled:hover:text-[#888]"
                  title="Previous Document"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-mono px-2 text-[#aaa]">
                  {activeDocIndex + 1} / {totalDocs}
                </span>
                <button
                  onClick={handleNextDoc}
                  disabled={activeDocIndex === totalDocs - 1}
                  className="p-1.5 rounded-lg text-[#888] hover:text-[#eee] disabled:opacity-30 disabled:hover:text-[#888]"
                  title="Next Document"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <button
              onClick={() => onVerifyDocument(property.id, currentDoc.id, !currentDoc.verified)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                currentDoc.verified
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/25'
                  : 'bg-[#d4af37] text-black hover:opacity-90 shadow-md shadow-[#d4af37]/20'
              }`}
            >
              {currentDoc.verified ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Certified Verified</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verify Document</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#777] hover:text-[#f0f0f0] hover:bg-[#202020] transition-colors ml-1"
              title="Close Viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* MAIN BODY: 2-COLUMN SPLIT (HIGH RESOLUTION DOCUMENT VIEW & AUDIT METADATA) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          
          {/* LEFT 8-COLS: HIGH FIDELITY SIMULATED LEGAL DOCUMENT CANVAS */}
          <div className="lg:col-span-8 bg-[#070707] p-4 sm:p-6 overflow-y-auto flex flex-col items-center justify-start border-r border-[#1e1e1e] relative">
            
            {/* Zoom / Canvas Controls Toolbar */}
            <div className="sticky top-0 z-20 flex items-center gap-2 bg-[#121212]/90 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-[#2a2a2a] shadow-xl mb-4">
              <span className="text-[11px] font-semibold text-[#888] mr-1">Zoom: {zoomLevel}%</span>
              <button
                onClick={() => setZoomLevel(Math.max(70, zoomLevel - 15))}
                className="p-1 rounded-lg text-[#aaa] hover:text-[#eee] hover:bg-[#222]"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel(Math.min(150, zoomLevel + 15))}
                className="p-1 rounded-lg text-[#aaa] hover:text-[#eee] hover:bg-[#222]"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel(100)}
                className="text-[10px] text-[#888] hover:text-[#d4af37] px-1 font-mono"
              >
                Reset
              </button>
              <div className="w-[1px] h-4 bg-[#333] mx-1" />
              <button
                onClick={() => window.print()}
                className="p-1 rounded-lg text-[#aaa] hover:text-[#eee] hover:bg-[#222]"
                title="Print Audit Copy"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>

            {/* SIMULATED DOCUMENT PAPER CONTAINER */}
            <div
              style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
              className="w-full max-w-2xl bg-[#fdfcf7] text-[#111111] rounded-2xl shadow-2xl p-8 sm:p-10 border-4 border-[#e5dfd3] space-y-6 relative transition-transform duration-200 select-text"
            >
              {/* Document Header Seal & Watermark */}
              <div className="text-center space-y-2 border-b-2 border-[#111] pb-5 relative">
                <div className="absolute top-0 right-0 w-16 h-16 rounded-full border-2 border-emerald-700/60 flex items-center justify-center rotate-12 text-emerald-800 text-[9px] font-black uppercase tracking-tighter p-1 text-center opacity-80 pointer-events-none">
                  {currentDoc.verified ? 'CERTIFIED • AUTHENTIC • LASG' : 'AUDIT PENDING'}
                </div>

                <div className="w-16 h-16 mx-auto rounded-full bg-[#111] text-[#d4af37] flex items-center justify-center font-serif text-2xl font-black shadow-inner">
                  EH
                </div>
                <div className="space-y-0.5">
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#555] block">
                    Federal Republic of Nigeria • Lagos Land Registry
                  </span>
                  <h1 className="text-xl sm:text-2xl font-serif font-black tracking-wide uppercase text-[#111]">
                    {isCofO ? 'Certificate of Occupancy' : isSurvey ? 'Cadastral Survey Plan' : isDeed ? 'Deed of Assignment' : 'Physical Planning Development Permit'}
                  </h1>
                  <p className="text-[11px] text-[#444] font-serif italic">
                    Registered Title Deeds & Cadastral Mapping Department
                  </p>
                </div>
              </div>

              {/* Document Registration Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#f4eee1] p-3 rounded-xl border border-[#ded5c2] text-[11px] font-mono">
                <div>
                  <span className="text-[#777] block text-[9px]">REGISTRATION NO:</span>
                  <span className="font-bold text-[#111]">
                    {isCofO ? 'LOS/IKY/CO-2024-9842' : isSurvey ? 'PLAN/LA/2023/8802' : 'DA/IKY/VOL-42/91'}
                  </span>
                </div>
                <div>
                  <span className="text-[#777] block text-[9px]">PAGE / VOLUME:</span>
                  <span className="font-bold text-[#111]">Page 42, Vol 1092</span>
                </div>
                <div>
                  <span className="text-[#777] block text-[9px]">DATE OF ISSUE:</span>
                  <span className="font-bold text-[#111]">{currentDoc.uploadedAt}</span>
                </div>
                <div>
                  <span className="text-[#777] block text-[9px]">BEACON MATRIX:</span>
                  <span className="font-bold text-[#111]">#PB-4910 to #PB-4914</span>
                </div>
              </div>

              {/* Legal Recital & Grant Statement */}
              <div className="space-y-3 text-xs leading-relaxed font-serif text-[#222]">
                <p>
                  <strong>THIS IS TO CERTIFY</strong> that the piece or parcel of land delineated in the registered survey plan hereto annexed, lying and situated at:
                </p>
                <div className="p-3 bg-[#fdfaf2] border-l-4 border-[#d4af37] font-sans font-bold text-xs text-[#111] uppercase">
                  {property.address}, {property.city}, {property.state} ({property.sqft.toLocaleString()} SQFT / {(property.sqft * 0.092903).toFixed(1)} SQM)
                </div>
                <p>
                  Has been granted under the statutory provisions of the Land Use Act to <strong>{property.submittedBy?.userName || property.agent.name}</strong>, with all attendant rights, covenants, and easements in accordance with cadastral specifications.
                </p>
              </div>

              {/* Graphical Cartography or Cadastral Diagram Simulation */}
              <div className="p-4 bg-[#f2ecde] border-2 border-dashed border-[#b8ab92] rounded-xl text-center space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#666]">
                  <span>Scale: 1:1,000</span>
                  <span>Grid: Universal Transverse Mercator (UTM Zone 31N)</span>
                  <span>Coordinate Datum: Minna Datum</span>
                </div>

                <div className="h-44 bg-[#faf7ef] rounded-lg border border-[#ded5c2] p-4 flex flex-col items-center justify-center relative overflow-hidden">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5dec9_1px,transparent_1px),linear-gradient(to_bottom,#e5dec9_1px,transparent_1px)] bg-[size:24px_24px] opacity-60" />
                  
                  {/* Cadastral Polygon Shape */}
                  <div className="relative z-10 w-48 h-28 border-2 border-red-700 bg-amber-100/40 rounded flex flex-col items-center justify-center shadow">
                    <span className="text-[10px] font-black text-red-800 uppercase font-mono">PLOT {property.id.replace('prop-', '#')}</span>
                    <span className="text-[9px] font-bold text-[#444] font-mono">Area: {(property.sqft * 0.092903).toFixed(1)} m²</span>
                    <span className="text-[8px] text-emerald-800 font-mono mt-1">LAT: {property.location.lat.toFixed(4)}°N</span>
                    <span className="text-[8px] text-emerald-800 font-mono">LNG: {property.location.lng.toFixed(4)}°E</span>

                    {/* Corner Beacon Markers */}
                    <div className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-red-600 border border-black" title="Beacon PB-4910" />
                    <div className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-red-600 border border-black" title="Beacon PB-4911" />
                    <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 rounded-full bg-red-600 border border-black" title="Beacon PB-4912" />
                    <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 rounded-full bg-red-600 border border-black" title="Beacon PB-4913" />
                  </div>

                  <span className="relative z-10 text-[9px] font-sans text-[#777] mt-2">
                    Verified Boundary Coordinate Matrix & NIS Seal
                  </span>
                </div>
              </div>

              {/* Signatures & Execution Seals */}
              <div className="pt-4 border-t border-[#ccc] grid grid-cols-2 gap-6 text-center text-xs font-serif">
                <div className="space-y-1">
                  <div className="h-10 flex items-end justify-center">
                    <span className="font-serif italic font-bold text-base text-[#222]">Surv. B. Adeyemi, FNIS</span>
                  </div>
                  <div className="border-t border-[#444] pt-1">
                    <p className="font-bold text-[#111]">Registered Surveyor in Charge</p>
                    <p className="text-[10px] text-[#666]">NIS Accr. No. NIS/LA/1842</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="h-10 flex items-end justify-center">
                    <span className="font-serif italic font-bold text-base text-[#222]">Hon. Commissioner for Lands</span>
                  </div>
                  <div className="border-t border-[#444] pt-1">
                    <p className="font-bold text-[#111]">Governor's Authorized Seal</p>
                    <p className="text-[10px] text-[#666]">Lagos State Lands Bureau</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT 4-COLS: COMPLIANCE AUDIT SIDEBAR & DECISION CONTROLS */}
          <div className="lg:col-span-4 bg-[#0d0d0d] p-6 space-y-6 flex flex-col justify-between overflow-y-auto">
            
            <div className="space-y-6">
              
              {/* Document Overview */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Compliance Audit Matrix
                </h4>
                <div className="bg-[#141414] p-3.5 rounded-2xl border border-[#222] space-y-2.5 text-xs">
                  <div className="flex justify-between text-[#888]">
                    <span>File Format:</span>
                    <span className="text-[#f0f0f0] font-mono">PDF / Certified Vector</span>
                  </div>
                  <div className="flex justify-between text-[#888]">
                    <span>File Size:</span>
                    <span className="text-[#f0f0f0] font-mono">{currentDoc.fileSize}</span>
                  </div>
                  <div className="flex justify-between text-[#888]">
                    <span>Uploaded Date:</span>
                    <span className="text-[#f0f0f0]">{currentDoc.uploadedAt}</span>
                  </div>
                  <div className="flex justify-between text-[#888]">
                    <span>Verification State:</span>
                    <span className={currentDoc.verified ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                      {currentDoc.verified ? '✓ Official Verified' : '⏳ Pending Approval'}
                    </span>
                  </div>
                  {currentDoc.notes && (
                    <div className="pt-2 border-t border-[#222] text-[11px] text-[#aaa]">
                      <span className="text-[#777] block text-[10px]">Auditor Notes:</span>
                      {currentDoc.notes}
                    </div>
                  )}
                </div>
              </div>

              {/* All Documents in this Property */}
              {property.documents && property.documents.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#888] uppercase tracking-wider">
                    Property Document Bundle ({property.documents.length})
                  </h4>
                  <div className="space-y-1.5">
                    {property.documents.map((doc, idx) => (
                      <button
                        key={doc.id}
                        onClick={() => setActiveDocIndex(idx)}
                        className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                          idx === activeDocIndex
                            ? 'bg-[#1e1a10] border-[#d4af37] text-[#d4af37]'
                            : 'bg-[#141414] border-[#222] text-[#888] hover:text-[#eee]'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FileText className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{doc.name}</span>
                        </div>
                        {doc.verified ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Rejection Form Box */}
              {showRejectBox && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl space-y-3 animate-fade-in">
                  <h5 className="text-xs font-bold text-red-400 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" /> Reject Listing & Document
                  </h5>
                  <textarea
                    rows={3}
                    placeholder="Specify legal discrepancy or missing documentation..."
                    value={rejectReason}
                    onChange={e => setRejectReason(e.target.value)}
                    className="w-full p-2.5 bg-[#090909] border border-red-500/30 rounded-xl text-xs text-[#eee] focus:outline-none focus:border-red-400"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setShowRejectBox(false)}
                      className="px-3 py-1.5 text-xs text-[#888]"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleConfirmReject}
                      className="px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl"
                    >
                      Confirm Rejection
                    </button>
                  </div>
                </div>
              )}

              {/* Revision Request Form Box */}
              {showRevisionBox && (
                <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-3 animate-fade-in">
                  <h5 className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> Request Document Re-scan
                  </h5>
                  <textarea
                    rows={3}
                    placeholder="e.g. Please re-upload Survey Plan page 2 with legible beacon numbers..."
                    value={revisionNotes}
                    onChange={e => setRevisionNotes(e.target.value)}
                    className="w-full p-2.5 bg-[#090909] border border-amber-500/30 rounded-xl text-xs text-[#eee] focus:outline-none focus:border-amber-400"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setShowRevisionBox(false)}
                      className="px-3 py-1.5 text-xs text-[#888]"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleConfirmRevision}
                      className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-xl"
                    >
                      Send Revision Notice
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* ACTION FOOTER: APPROVE OR REJECT THE LISTING */}
            <div className="pt-4 border-t border-[#1c1c1c] space-y-2">
              <span className="text-[10px] text-[#777] uppercase tracking-wider block font-bold">
                Executive Listing Clearance Actions
              </span>

              <button
                onClick={handleConfirmApprove}
                className="w-full py-3 bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] hover:opacity-95 text-black font-bold text-xs rounded-xl shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve Listing & Publish to Public Market</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setShowRevisionBox(true);
                    setShowRejectBox(false);
                  }}
                  className="py-2.5 bg-[#161616] hover:bg-[#202020] text-amber-400 border border-amber-500/30 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Request Fix</span>
                </button>

                <button
                  onClick={() => {
                    setShowRejectBox(true);
                    setShowRevisionBox(false);
                  }}
                  className="py-2.5 bg-[#161616] hover:bg-[#202020] text-red-400 border border-red-500/30 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Reject Listing</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
