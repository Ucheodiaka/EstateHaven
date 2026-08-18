import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Home,
  Grid,
  PlusCircle,
  User,
  ShieldCheck,
  Heart,
  MessageSquare,
  Lock
} from 'lucide-react';

export const MobileNav: React.FC = () => {
  const {
    currentAppView,
    navigateTo,
    setActiveModal,
    conversations,
    pendingApprovalsCount,
    pendingCredentialsCount,
    canAccessAdmin
  } = useApp();

  const unreadMessagesCount = conversations.reduce((acc, c) => acc + c.unreadCount, 0);
  const totalAdminPending = pendingApprovalsCount + (pendingCredentialsCount || 0);

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#080808]/95 backdrop-blur-xl border-t border-[#1f1f1f] px-2 py-1.5 shadow-2xl safe-area-inset-bottom">
      <div className="flex items-center justify-around">
        
        {/* 1. Home */}
        <button
          onClick={() => navigateTo('landing')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
            currentAppView === 'landing'
              ? 'text-[#d4af37]'
              : 'text-[#888888] hover:text-[#e0e0e0]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Home</span>
        </button>

        {/* 2. Explore / Marketplace */}
        <button
          onClick={() => navigateTo('explore')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
            currentAppView === 'explore'
              ? 'text-[#d4af37]'
              : 'text-[#888888] hover:text-[#e0e0e0]'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Explore</span>
        </button>

        {/* 3. Post Property CTA (Raised Button) */}
        <button
          onClick={() => setActiveModal('post_property')}
          className="flex flex-col items-center justify-center -mt-4"
        >
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#d4af37] to-[#f3e5ab] text-black flex items-center justify-center shadow-lg shadow-[#d4af37]/30 active:scale-90 transition-transform">
            <PlusCircle className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold text-[#d4af37] mt-0.5">Post</span>
        </button>

        {/* 4. User Dashboard */}
        <button
          onClick={() => navigateTo('user_dashboard', 'overview')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all relative ${
            currentAppView === 'user_dashboard'
              ? 'text-[#d4af37]'
              : 'text-[#888888] hover:text-[#e0e0e0]'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Dashboard</span>
          {unreadMessagesCount > 0 && (
            <span className="absolute top-0.5 right-2 w-2 h-2 rounded-full bg-[#d4af37] ring-2 ring-[#080808]" />
          )}
        </button>

        {/* 5. Admin Hub */}
        <button
          onClick={() => navigateTo('admin_panel', 'analytics')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all relative ${
            currentAppView === 'admin_panel'
              ? 'text-[#d4af37]'
              : canAccessAdmin
              ? 'text-[#d4af37]/80 hover:text-[#d4af37]'
              : 'text-[#666666] hover:text-[#999999]'
          }`}
        >
          {canAccessAdmin ? (
            <ShieldCheck className="w-5 h-5 text-[#d4af37]" />
          ) : (
            <Lock className="w-5 h-5 text-amber-500/60" />
          )}
          <span className="text-[10px] font-semibold mt-0.5">
            {canAccessAdmin ? 'Admin' : 'Admin'}
          </span>
          {canAccessAdmin && totalAdminPending > 0 && (
            <span className="absolute top-0.5 right-2 px-1 py-0.2 min-w-[14px] h-[14px] bg-amber-500 text-black text-[8px] font-black rounded-full flex items-center justify-center shadow-md">
              {totalAdminPending}
            </span>
          )}
        </button>

      </div>
    </div>
  );
};
