import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Send,
  Sparkles,
  ShieldCheck,
  Building2,
  Calendar,
  FileCheck2,
  ChevronDown,
  MessageCircle,
  ExternalLink,
  Bot,
  User,
  CheckCheck
} from 'lucide-react';
import { formatWhatsAppNumber, openWhatsAppLink } from '../utils/whatsapp';

interface WhatsAppDepartment {
  id: string;
  name: string;
  role: string;
  phone: string;
  avatar: string;
  badge: string;
}

const WHATSAPP_DEPARTMENTS: WhatsAppDepartment[] = [
  {
    id: 'concierge',
    name: 'EstateHaven VIP Concierge',
    role: 'Executive Property Advisory & Inspection',
    phone: '+234 803 000 1122',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    badge: '24/7 Available'
  },
  {
    id: 'lagos_island',
    name: 'Lagos Island Luxury Desk',
    role: 'Ikoyi, Banana Island & Lekki Phase 1',
    phone: '+234 802 555 3344',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    badge: 'Lagos Island'
  },
  {
    id: 'abuja_diplomatic',
    name: 'Abuja Diplomatic Desk',
    role: 'Maitama, Asokoro & Guzape Villas',
    phone: '+234 809 777 8899',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    badge: 'Abuja FCT'
  },
  {
    id: 'legal_escrow',
    name: 'C of O & Legal Escrow Desk',
    role: 'Title Verification & Governor’s Consent',
    phone: '+234 808 111 2233',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80',
    badge: 'Legal & Title'
  }
];

const PRESET_TOPICS = [
  {
    icon: Calendar,
    title: 'Book a VIP Property Viewing',
    message: 'Hello EstateHaven, I would like to schedule a private VIP property inspection for luxury listings in Lagos/Abuja.'
  },
  {
    icon: FileCheck2,
    title: 'Verify C of O / Governor’s Consent',
    message: 'Hello Legal Desk, I would like to verify the land title and documentation (C of O / Governor’s Consent) for a listing.'
  },
  {
    icon: Building2,
    title: 'List My Luxury Property',
    message: 'Hello EstateHaven, I am a property developer/landlord and would like to list my luxury property on your verified platform.'
  },
  {
    icon: Sparkles,
    title: 'Speak with Senior Property Broker',
    message: 'Hello, I am looking to invest in luxury real estate in Nigeria. Can I speak directly with a senior property advisor?'
  }
];

export const WhatsAppWidget: React.FC = () => {
  const { showToast, currentUser } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDept, setSelectedDept] = useState<WhatsAppDepartment>(WHATSAPP_DEPARTMENTS[0]);
  const [message, setMessage] = useState(
    'Hello EstateHaven, I would like to inquire about your verified luxury property portfolio.'
  );
  const [showDeptDropdown, setShowDeptDropdown] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleLaunchWhatsApp = (customMsg?: string) => {
    const textToSend = customMsg || message;
    if (!textToSend.trim()) return;

    openWhatsAppLink(selectedDept.phone, textToSend);

    showToast(
      "Launching WhatsApp Chat 💬",
      `Connecting to ${selectedDept.name} (${selectedDept.phone})...`,
      "success"
    );
  };

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end pointer-events-auto">
      
      {/* Expanded WhatsApp Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="w-[92vw] sm:w-[380px] bg-[#0c0c0c] border border-[#222] rounded-3xl shadow-2xl overflow-hidden mb-3 text-left flex flex-col border-emerald-500/20"
          >
            
            {/* WhatsApp Header (Emerald Theme + Gold Accents) */}
            <div className="bg-gradient-to-r from-[#075e54] via-[#128c7e] to-[#25d366] p-4 text-white relative">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={selectedDept.avatar}
                      alt={selectedDept.name}
                      className="w-11 h-11 rounded-2xl object-cover border-2 border-white/40 shadow"
                    />
                    <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-[#075e54] rounded-full" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-bold text-white tracking-tight">
                        {selectedDept.name}
                      </h4>
                      <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                    </div>
                    <p className="text-[11px] text-emerald-100/90 leading-tight">
                      {selectedDept.role}
                    </p>
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-emerald-100 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                      <span>Online • Replies within 2 mins</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-xl bg-black/20 hover:bg-black/40 text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Department Switcher Strip */}
            <div className="p-2.5 bg-[#121212] border-b border-[#1f1f1f]">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowDeptDropdown(!showDeptDropdown)}
                  className="w-full px-3 py-2 bg-[#181818] hover:bg-[#202020] border border-[#2a2a2a] rounded-xl flex items-center justify-between text-xs text-[#e0e0e0] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="text-[10px] uppercase font-bold text-[#d4af37] bg-[#d4af37]/10 px-1.5 py-0.5 rounded border border-[#d4af37]/30">
                      {selectedDept.badge}
                    </span>
                    <span className="truncate text-xs font-semibold">{selectedDept.name}</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-[#888] shrink-0" />
                </button>

                {showDeptDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1.5 bg-[#161616] border border-[#2f2f2f] rounded-2xl shadow-xl overflow-hidden z-30 py-1 space-y-0.5">
                    {WHATSAPP_DEPARTMENTS.map(dept => (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => {
                          setSelectedDept(dept);
                          setShowDeptDropdown(false);
                        }}
                        className={`w-full p-2.5 flex items-center justify-between text-left transition-colors cursor-pointer ${
                          dept.id === selectedDept.id
                            ? 'bg-[#222] text-[#d4af37]'
                            : 'hover:bg-[#1e1e1e] text-[#ccc]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={dept.avatar}
                            alt={dept.name}
                            className="w-7 h-7 rounded-xl object-cover"
                          />
                          <div className="min-w-0">
                            <span className="text-xs font-bold block truncate">{dept.name}</span>
                            <span className="text-[10px] text-[#888] block truncate">{dept.role}</span>
                          </div>
                        </div>
                        <span className="text-[9px] font-mono text-[#888] shrink-0 ml-2">
                          {dept.phone}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Chat Body & Quick Presets */}
            <div className="p-4 space-y-3 bg-[#0a0a0a] max-h-[320px] overflow-y-auto">
              
              {/* Automated Welcome Bubble */}
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3 bg-[#151515] border border-[#222] rounded-2xl rounded-tl-none text-xs text-[#ddd] leading-relaxed shadow-sm">
                  <p className="font-semibold text-emerald-400 mb-1 flex items-center gap-1">
                    <span>Welcome to EstateHaven WhatsApp Concierge</span>
                  </p>
                  <p className="text-[11px] text-[#aaa]">
                    How can we assist your luxury property search or verification in Nigeria today? Choose a prompt below or type a message.
                  </p>
                </div>
              </div>

              {/* Preset One-Click Inquiries */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#666] block">
                  Quick Inquiry Presets:
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {PRESET_TOPICS.map((topic, i) => {
                    const IconComp = topic.icon;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setMessage(topic.message);
                          handleLaunchWhatsApp(topic.message);
                        }}
                        className="p-2.5 bg-[#141414] hover:bg-[#1c1c1c] border border-[#222] hover:border-emerald-500/40 rounded-xl text-left transition-all flex items-center justify-between group cursor-pointer"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <IconComp className="w-3.5 h-3.5 text-[#d4af37] group-hover:text-emerald-400 shrink-0 transition-colors" />
                          <span className="text-xs font-semibold text-[#ccc] group-hover:text-[#fff] truncate">
                            {topic.title}
                          </span>
                        </div>
                        <Send className="w-3 h-3 text-[#666] group-hover:text-emerald-400 shrink-0 ml-2" />
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Input Footer & Direct Send */}
            <div className="p-3 bg-[#111] border-t border-[#1f1f1f] space-y-2">
              <div className="relative">
                <textarea
                  rows={2}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Type custom inquiry for WhatsApp..."
                  className="w-full px-3 py-2 bg-[#181818] rounded-xl border border-[#282828] text-xs text-[#f0f0f0] placeholder-[#666] focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                />
              </div>

              <button
                type="button"
                onClick={() => handleLaunchWhatsApp()}
                className="w-full py-2.5 bg-gradient-to-r from-[#25d366] to-[#128c7e] hover:from-[#2bf376] hover:to-[#17a090] text-black font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer transform active:scale-98"
              >
                {/* Official WhatsApp SVG */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.582 1.832.909 2.796.909 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm0 10.378c-.89 0-1.745-.262-2.485-.758l-.178-.119-1.579.414.421-1.539-.13-.186c-.543-.777-.829-1.564-.828-2.424.001-2.417 1.967-4.383 4.384-4.383 2.418 0 4.384 1.966 4.384 4.383 0 2.418-1.966 4.384-4.384 4.384zm6.059-10.378c-1.619-1.619-3.771-2.51-6.059-2.51-4.721 0-8.563 3.842-8.564 8.563 0 1.508.393 2.98 1.139 4.273l-1.21 4.417 4.52-1.186c1.246.68 2.646 1.038 4.115 1.038h.004c4.721 0 8.563-3.842 8.564-8.563 0-2.288-.891-4.44-2.51-6.059z" />
                </svg>
                <span>Start Chat on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </button>

              <div className="text-[10px] text-center text-[#666] flex items-center justify-center gap-1">
                <CheckCheck className="w-3 h-3 text-emerald-400" />
                <span>Instant encrypted direct bridge to WhatsApp</span>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Speed Dial Floating Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => {
          setIsOpen(!isOpen);
          setHasInteracted(true);
        }}
        className="relative group p-3.5 sm:p-4 rounded-full bg-gradient-to-tr from-[#128c7e] via-[#25d366] to-[#2bf376] text-black shadow-2xl shadow-emerald-500/40 flex items-center justify-center cursor-pointer border-2 border-white/20"
        aria-label="Open WhatsApp Concierge Chat"
      >
        {/* Pulsing Ripple Effect */}
        {!isOpen && !hasInteracted && (
          <span className="absolute -inset-1 rounded-full bg-emerald-400/40 animate-ping pointer-events-none" />
        )}

        {isOpen ? (
          <X className="w-6 h-6 text-black" />
        ) : (
          <div className="flex items-center gap-2">
            {/* WhatsApp Logo */}
            <svg className="w-6 h-6 fill-current text-black" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.582 1.832.909 2.796.909 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm0 10.378c-.89 0-1.745-.262-2.485-.758l-.178-.119-1.579.414.421-1.539-.13-.186c-.543-.777-.829-1.564-.828-2.424.001-2.417 1.967-4.383 4.384-4.383 2.418 0 4.384 1.966 4.384 4.383 0 2.418-1.966 4.384-4.384 4.384zm6.059-10.378c-1.619-1.619-3.771-2.51-6.059-2.51-4.721 0-8.563 3.842-8.564 8.563 0 1.508.393 2.98 1.139 4.273l-1.21 4.417 4.52-1.186c1.246.68 2.646 1.038 4.115 1.038h.004c4.721 0 8.563-3.842 8.564-8.563 0-2.288-.891-4.44-2.51-6.059z" />
            </svg>
            <span className="hidden md:inline font-bold text-xs text-black pr-1 tracking-tight">
              WhatsApp Chat
            </span>
          </div>
        )}

        {/* Online Status Dot */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-300 border-2 border-[#050505] rounded-full shadow" />
      </motion.button>

    </div>
  );
};
