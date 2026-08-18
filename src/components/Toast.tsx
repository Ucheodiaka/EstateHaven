import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, CheckCircle2, Info, AlertTriangle, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Toast: React.FC = () => {
  const { toastMessage, clearToast } = useApp();

  const getIcon = () => {
    switch (toastMessage?.type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
      case 'alert':
        return <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />;
      default:
        return <Info className="w-5 h-5 text-[#d4af37] shrink-0" />;
    }
  };

  const getBorderColor = () => {
    switch (toastMessage?.type) {
      case 'success':
        return 'border-emerald-500/40 bg-[#0d140e]/95';
      case 'alert':
        return 'border-amber-500/40 bg-[#161208]/95';
      default:
        return 'border-[#d4af37]/40 bg-[#12110c]/95';
    }
  };

  const getBadgeColor = () => {
    switch (toastMessage?.type) {
      case 'success':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'alert':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      default:
        return 'bg-[#d4af37]/15 text-[#d4af37] border-[#d4af37]/30';
    }
  };

  const getProgressBarColor = () => {
    switch (toastMessage?.type) {
      case 'success':
        return 'bg-emerald-400';
      case 'alert':
        return 'bg-amber-400';
      default:
        return 'bg-[#d4af37]';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence mode="wait">
        {toastMessage && (
          <motion.div
            key={toastMessage.id || toastMessage.title}
            layout
            initial={{ opacity: 0, y: 35, scale: 0.94, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 20, scale: 0.94, filter: 'blur(4px)', transition: { duration: 0.22, ease: 'easeInOut' } }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            drag="x"
            dragConstraints={{ left: 0, right: 200 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 80) clearToast();
            }}
            className={`pointer-events-auto relative rounded-2xl shadow-2xl border backdrop-blur-xl p-4 overflow-hidden text-left ${getBorderColor()}`}
          >
            {/* Top subtle glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/10 blur-2xl rounded-full pointer-events-none" />

            <div className="flex items-start gap-3.5 relative z-10">
              <div className={`p-2.5 rounded-xl border flex items-center justify-center ${getBadgeColor()}`}>
                {getIcon()}
              </div>

              <div className="flex-1 min-w-0 pr-2">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-[#f5f5f5] font-serif tracking-wide truncate">
                    {toastMessage.title}
                  </h4>
                  <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 rounded border shrink-0 ${getBadgeColor()}`}>
                    {toastMessage.type || 'system'}
                  </span>
                </div>
                <p className="text-xs text-[#b8b8b8] mt-1 leading-relaxed">
                  {toastMessage.message}
                </p>
              </div>

              <button
                onClick={clearToast}
                className="text-[#777] hover:text-[#f0f0f0] hover:bg-[#222]/80 p-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
                aria-label="Close Notification"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Smooth animated progress indicator bar */}
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 4.5, ease: 'linear' }}
              className={`absolute bottom-0 left-0 h-[2.5px] opacity-75 ${getProgressBarColor()}`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
