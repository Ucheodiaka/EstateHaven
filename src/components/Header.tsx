import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Language } from '../lib/translations';
import {
  Building2,
  PlusCircle,
  Bookmark,
  Calendar,
  MessageSquare,
  User,
  Sun,
  Moon,
  Globe,
  Bell,
  Grid,
  ChevronDown,
  Check,
  ShieldCheck,
  Clock,
  LogOut,
  SlidersHorizontal,
  MoreVertical,
  Layers,
  Lock
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    t,
    currentLanguage,
    setLanguage,
    isDarkMode,
    toggleDarkMode,
    currentUser,
    isUserLoggedIn,
    logoutUser,
    isAdmin,
    canAccessAdmin,
    isAdminLoggedIn,
    logoutAdmin,
    adminUser,
    activeModal,
    setActiveModal,
    currentAppView,
    navigateTo,
    conversations,
    notifications,
    recentViews,
    pendingApprovalsCount,
    markNotificationRead,
    clearAllNotifications,
    simulateNewPropertyAlert
  } = useApp();

  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const unreadMessagesCount = conversations.reduce((acc, c) => acc + c.unreadCount, 0);
  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-md border-b border-[#1f1f1f] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* 1. Left: Brand Logo & Marketplace Explore Link */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={() => navigateTo('landing')}
              className="flex items-center gap-2.5 group text-left cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#d4af37] to-[#aa8c2c] flex items-center justify-center text-black shadow-md shadow-[#d4af37]/20 group-hover:scale-105 transition-transform">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#e0e0e0] block leading-none">
                  Estate<span className="text-[#d4af37]">Haven</span>
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-wider text-[#d4af37] block mt-0.5">
                  Verified Luxury
                </span>
              </div>
            </button>

            {/* Explore Marketplace direct button */}
            <button
              onClick={() => navigateTo('explore')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                currentAppView === 'explore'
                  ? 'bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/30'
                  : 'text-[#888888] hover:text-[#e0e0e0] hover:bg-[#121212]'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Explore Marketplace</span>
            </button>
          </div>

          {/* 2. Right: The 3 Core Actions Requested (Post a Property, Admin Panel, User Dashboard) + Quick Tools */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Action 1: POST A PROPERTY */}
            <button
              onClick={() => setActiveModal('post_property')}
              className="flex items-center gap-1.5 bg-gradient-to-r from-[#d4af37] to-[#c5a028] hover:from-[#e5c048] hover:to-[#d4af37] text-black text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg shadow-[#d4af37]/15 transition-all transform active:scale-95 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t.navPostProperty}</span>
            </button>

            {/* Action 2: USER DASHBOARD */}
            <button
              onClick={() => navigateTo('user_dashboard', 'overview')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                currentAppView === 'user_dashboard'
                  ? 'bg-[#1e1e1e] text-[#d4af37] border-[#d4af37]/50 shadow-sm'
                  : 'bg-[#121212] text-[#e0e0e0] border-[#222222] hover:border-[#333333]'
              }`}
            >
              {isUserLoggedIn ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-5 h-5 rounded-full object-cover ring-1 ring-[#d4af37]"
                />
              ) : (
                <User className="w-4 h-4 text-[#888]" />
              )}
              <span className="hidden md:inline font-semibold">
                {isUserLoggedIn ? (currentUser?.name || 'Resident').split(' ')[0] : 'User Portal'}
              </span>
              <span className="md:hidden">Dashboard</span>
            </button>

            {/* Action 3: ADMIN PANEL (Strict Access Control) */}
            <button
              onClick={() => navigateTo('admin_panel', 'analytics')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all relative border cursor-pointer ${
                currentAppView === 'admin_panel'
                  ? 'bg-[#d4af37] text-black border-[#d4af37] shadow-md'
                  : canAccessAdmin
                  ? 'bg-[#141414] text-[#d4af37] border-[#d4af37]/40 hover:bg-[#1f1c12]'
                  : 'bg-[#121212] text-[#888888] border-[#222222] hover:border-[#333333] hover:text-[#bbb]'
              }`}
              title={canAccessAdmin ? "Executive Admin Suite (Authorized)" : "Executive Admin Portal (Restricted Access)"}
            >
              {canAccessAdmin ? (
                <ShieldCheck className="w-3.5 h-3.5 text-inherit" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-amber-500/70" />
              )}
              <span className="hidden sm:inline">{canAccessAdmin ? 'Admin Suite' : 'Admin Panel'}</span>
              <span className="sm:hidden">Admin</span>
              {canAccessAdmin && pendingApprovalsCount > 0 && (
                <span className={`px-1.5 py-0.2 min-w-[16px] h-[16px] rounded-full text-[9px] font-black flex items-center justify-center ${
                  currentAppView === 'admin_panel' ? 'bg-black text-[#d4af37]' : 'bg-amber-500 text-black animate-pulse'
                }`}>
                  {pendingApprovalsCount}
                </span>
              )}
            </button>

            {/* Consolidated More / Settings Dropdown for Secondary Tools */}
            <div className="relative">
              <button
                onClick={() => setMoreMenuOpen(!moreMenuOpen)}
                className={`p-2 rounded-xl text-[#888888] hover:text-[#e0e0e0] hover:bg-[#141414] transition-colors relative border ${
                  moreMenuOpen ? 'bg-[#161616] text-[#d4af37] border-[#333]' : 'border-transparent'
                }`}
                title="More Tools & Settings"
              >
                <MoreVertical className="w-4 h-4" />
                {(unreadMessagesCount > 0 || unreadNotifsCount > 0) && (
                  <span className="absolute 1 top-1.5 right-1.5 w-2 h-2 bg-[#d4af37] rounded-full" />
                )}
              </button>

              {moreMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-[#0e0e0e] rounded-2xl shadow-2xl border border-[#222222] py-2 z-50 divide-y divide-[#1c1c1c]">
                  
                  {/* Quick Access Tools */}
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setActiveModal('messages');
                        setMoreMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-[#a0a0a0] hover:bg-[#151515] hover:text-[#d4af37] transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <MessageSquare className="w-4 h-4 text-[#d4af37]" />
                        <span>Messages & Inquiries</span>
                      </span>
                      {unreadMessagesCount > 0 && (
                        <span className="px-1.5 py-0.5 bg-[#d4af37] text-black text-[10px] font-bold rounded-full">
                          {unreadMessagesCount}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        setActiveModal('calendar');
                        setMoreMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-[#a0a0a0] hover:bg-[#151515] hover:text-[#d4af37] transition-colors"
                    >
                      <Calendar className="w-4 h-4 text-[#d4af37]" />
                      <span>Viewing Calendar</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveModal('saved_searches');
                        setMoreMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-[#a0a0a0] hover:bg-[#151515] hover:text-[#d4af37] transition-colors"
                    >
                      <Bookmark className="w-4 h-4 text-[#d4af37]" />
                      <span>Saved Searches & Alerts</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveModal('recent_views');
                        setMoreMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-[#a0a0a0] hover:bg-[#151515] hover:text-[#d4af37] transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[#d4af37]" />
                        <span>Recently Viewed</span>
                      </span>
                      {recentViews.length > 0 && (
                        <span className="text-[10px] text-[#666] font-mono">
                          {recentViews.length}
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Preferences: Theme & Language */}
                  <div className="py-2 px-3 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#888] font-semibold flex items-center gap-2">
                        {isDarkMode ? <Moon className="w-3.5 h-3.5 text-[#d4af37]" /> : <Sun className="w-3.5 h-3.5 text-[#d4af37]" />}
                        Theme Mode
                      </span>
                      <button
                        onClick={toggleDarkMode}
                        className="px-2 py-1 bg-[#1a1a1a] hover:bg-[#252525] text-[11px] text-[#e0e0e0] font-semibold rounded-lg transition-colors"
                      >
                        {isDarkMode ? 'Dark' : 'Light'}
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#888] font-semibold flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5 text-[#d4af37]" />
                        Language
                      </span>
                      <select
                        value={currentLanguage}
                        onChange={e => setLanguage(e.target.value as Language)}
                        className="bg-[#1a1a1a] text-[#e0e0e0] text-[11px] font-semibold rounded-lg px-2 py-1 border border-[#333] focus:outline-none"
                      >
                        {languages.map(l => (
                          <option key={l.code} value={l.code}>
                            {l.flag} {l.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Notifications drawer trigger */}
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setMoreMenuOpen(false);
                        setActiveModal('notification_drawer');
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-[#a0a0a0] hover:bg-[#151515] hover:text-[#d4af37] transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <Bell className="w-4 h-4 text-[#d4af37]" />
                        <span>System Notifications</span>
                      </span>
                      {unreadNotifsCount > 0 && (
                        <span className="px-1.5 py-0.5 bg-amber-500 text-black text-[10px] font-bold rounded-full">
                          {unreadNotifsCount} new
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Portal Sign-Out / Profile Reset / Sign In */}
                  <div className="pt-1">
                    <button
                      onClick={() => {
                        setMoreMenuOpen(false);
                        setActiveModal('auth_login');
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-[#d4af37] hover:bg-[#d4af37]/10 transition-colors text-left"
                    >
                      <span className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>Sign In / Switch Email</span>
                      </span>
                      <span className="text-[9px] uppercase tracking-wider font-bold bg-[#1f1f1f] px-1.5 py-0.5 rounded text-[#888]">
                        Auto-Route
                      </span>
                    </button>

                    {isUserLoggedIn && (
                      <button
                        onClick={() => {
                          logoutUser();
                          setMoreMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out ({(currentUser?.name || 'Resident').split(' ')[0]})</span>
                      </button>
                    )}
                    {isAdminLoggedIn && (
                      <button
                        onClick={() => {
                          logoutAdmin();
                          setMoreMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-amber-400 hover:bg-amber-500/10 transition-colors text-left"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Lock Admin Suite (Uche)</span>
                      </button>
                    )}
                  </div>

                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
