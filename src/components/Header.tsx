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
  MapPin,
  Grid,
  Map,
  Columns,
  ChevronDown,
  Check,
  ShieldCheck
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    t,
    currentLanguage,
    setLanguage,
    isDarkMode,
    toggleDarkMode,
    currentUser,
    allUsers,
    switchUser,
    activeModal,
    setActiveModal,
    conversations,
    notifications,
    viewMode,
    setViewMode,
    markNotificationRead,
    clearAllNotifications,
    simulateNewPropertyAlert
  } = useApp();

  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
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
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setActiveModal('none');
                setViewMode('grid');
              }}
              className="flex items-center gap-2.5 group text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d4af37] to-[#aa8c2c] flex items-center justify-center text-black shadow-lg shadow-[#d4af37]/20 group-hover:scale-105 transition-transform">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight text-[#e0e0e0] block leading-none">
                  Estate<span className="text-[#d4af37]">Haven</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#d4af37] block mt-0.5">
                  Luxury Real Estate
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#121212] p-1 rounded-xl border border-[#222222]">
            <button
              onClick={() => {
                setViewMode('grid');
                setActiveModal('none');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'grid' && activeModal === 'none'
                  ? 'bg-[#1a1a1a] text-[#d4af37] shadow-sm border border-[#d4af37]/30'
                  : 'text-[#888888] hover:text-[#e0e0e0]'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              {t.navExplore}
            </button>

            <button
              onClick={() => {
                setViewMode('map');
                setActiveModal('none');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'map' && activeModal === 'none'
                  ? 'bg-[#1a1a1a] text-[#d4af37] shadow-sm border border-[#d4af37]/30'
                  : 'text-[#888888] hover:text-[#e0e0e0]'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              {t.navMap}
            </button>

            <button
              onClick={() => {
                setViewMode('split');
                setActiveModal('none');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'split' && activeModal === 'none'
                  ? 'bg-[#1a1a1a] text-[#d4af37] shadow-sm border border-[#d4af37]/30'
                  : 'text-[#888888] hover:text-[#e0e0e0]'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              {t.splitView}
            </button>
          </nav>

          {/* Action Tools & User Profile Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Post Property CTA Button */}
            <button
              onClick={() => setActiveModal('post_property')}
              className="flex items-center gap-1.5 bg-[#d4af37] hover:bg-[#c5a028] text-black text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg shadow-[#d4af37]/15 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">{t.navPostProperty}</span>
            </button>

            {/* Saved Searches & Alerts */}
            <button
              onClick={() => setActiveModal('saved_searches')}
              title={t.navSavedSearches}
              className={`p-2 rounded-xl text-[#a0a0a0] hover:bg-[#121212] hover:text-[#e0e0e0] transition-colors relative ${
                activeModal === 'saved_searches' ? 'bg-[#121212] text-[#d4af37] border border-[#d4af37]/30' : ''
              }`}
            >
              <Bookmark className="w-4 h-4" />
            </button>

            {/* Viewing Calendar */}
            <button
              onClick={() => setActiveModal('calendar')}
              title={t.navCalendar}
              className={`p-2 rounded-xl text-[#a0a0a0] hover:bg-[#121212] hover:text-[#e0e0e0] transition-colors relative ${
                activeModal === 'calendar' ? 'bg-[#121212] text-[#d4af37] border border-[#d4af37]/30' : ''
              }`}
            >
              <Calendar className="w-4 h-4" />
            </button>

            {/* Messages Inbox */}
            <button
              onClick={() => setActiveModal('messages')}
              title={t.navMessages}
              className={`p-2 rounded-xl text-[#a0a0a0] hover:bg-[#121212] hover:text-[#e0e0e0] transition-colors relative ${
                activeModal === 'messages' ? 'bg-[#121212] text-[#d4af37] border border-[#d4af37]/30' : ''
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              {unreadMessagesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#d4af37] text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unreadMessagesCount}
                </span>
              )}
            </button>

            {/* Notifications Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="p-2 rounded-xl text-[#a0a0a0] hover:bg-[#121212] hover:text-[#e0e0e0] transition-colors relative"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadNotifsCount}
                  </span>
                )}
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#0e0e0e] rounded-2xl shadow-2xl border border-[#222222] py-3 z-50">
                  <div className="px-4 pb-3 border-b border-[#1f1f1f] flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#d4af37] uppercase tracking-wider font-serif">
                        Alert Notifications
                      </h4>
                      <p className="text-[11px] text-[#888888]">
                        Listing updates & viewing confirmations
                      </p>
                    </div>
                    {notifications.length > 0 && (
                      <button
                        onClick={clearAllNotifications}
                        className="text-[11px] font-semibold text-[#666666] hover:text-[#e0e0e0]"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-[#181818]">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-xs text-[#666666]">
                        No new notifications right now.
                      </div>
                    ) : (
                      notifications.map(n => (
                        <div
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={`p-3 text-xs transition-colors cursor-pointer hover:bg-[#151515] ${
                            !n.read ? 'bg-[#1a1810]' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-[#e0e0e0]">
                              {n.title}
                            </span>
                            <span className="text-[10px] text-[#666666] shrink-0">{n.time}</span>
                          </div>
                          <p className="text-[#a0a0a0] mt-1 leading-relaxed">
                            {n.body}
                          </p>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="p-2 border-t border-[#1f1f1f] text-center">
                    <button
                      onClick={() => {
                        setNotifDropdownOpen(false);
                        simulateNewPropertyAlert();
                      }}
                      className="w-full py-1.5 text-xs font-semibold text-[#d4af37] hover:bg-[#1a1a1a] rounded-lg transition-colors"
                    >
                      ⚡ Test & Simulate Instant Alert Match
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Language Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 p-2 rounded-xl text-[#a0a0a0] hover:bg-[#121212] text-xs font-semibold transition-colors"
              >
                <Globe className="w-4 h-4 text-[#d4af37]" />
                <span className="uppercase">{currentLanguage}</span>
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-[#0e0e0e] rounded-2xl shadow-2xl border border-[#222222] py-2 z-50">
                  {languages.map(l => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2 text-xs transition-colors ${
                        currentLanguage === l.code
                          ? 'bg-[#1a1810] text-[#d4af37] font-bold'
                          : 'text-[#a0a0a0] hover:bg-[#151515] hover:text-[#e0e0e0]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{l.flag}</span>
                        <span>{l.name}</span>
                      </span>
                      {currentLanguage === l.code && <Check className="w-3.5 h-3.5 text-[#d4af37]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              title={t.darkLightMode}
              className="p-2 rounded-xl text-[#a0a0a0] hover:bg-[#121212] hover:text-[#e0e0e0] transition-colors"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[#d4af37]" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* User Profile & Role Switcher */}
            <div className="relative ml-1">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1 pl-2 pr-2.5 rounded-xl border border-[#222222] bg-[#0d0d0d] hover:border-[#d4af37]/40 transition-colors"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-[#d4af37]/50"
                />
                <div className="hidden lg:block text-left">
                  <span className="text-xs font-bold text-[#e0e0e0] block leading-tight">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] text-[#d4af37] capitalize block">
                    {currentUser.role}
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#666666]" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-[#0e0e0e] rounded-2xl shadow-2xl border border-[#222222] py-3 z-50">
                  <div className="px-4 pb-3 border-b border-[#1f1f1f]">
                    <p className="text-[11px] font-semibold text-[#888888] uppercase tracking-wider font-serif">
                      Current User Profile
                    </p>
                    <p className="text-xs font-bold text-[#e0e0e0] mt-1">
                      {currentUser.name}
                    </p>
                    <p className="text-[11px] text-[#888888]">{currentUser.email}</p>
                  </div>

                  <div className="py-2">
                    <button
                      onClick={() => {
                        setActiveModal('profile');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#a0a0a0] hover:bg-[#151515] hover:text-[#e0e0e0]"
                    >
                      <User className="w-4 h-4 text-[#d4af37]" />
                      {t.navProfile}
                    </button>
                  </div>

                  <div className="border-t border-[#1f1f1f] pt-2 px-3">
                    <p className="text-[10px] font-bold text-[#888888] uppercase tracking-wider px-1 mb-1.5">
                      {t.switchUserRole}
                    </p>
                    {allUsers.map(u => (
                      <button
                        key={u.id}
                        onClick={() => {
                          switchUser(u.id);
                          setUserDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-colors mb-1 ${
                          currentUser.id === u.id
                            ? 'bg-[#1a1810] text-[#d4af37] font-bold border border-[#d4af37]/30'
                            : 'hover:bg-[#151515] text-[#a0a0a0]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <img src={u.avatar} alt={u.name} className="w-6 h-6 rounded-md object-cover" />
                          <div className="text-left">
                            <span className="block leading-none font-semibold">{u.name}</span>
                            <span className="text-[9px] uppercase tracking-wider opacity-75">{u.role}</span>
                          </div>
                        </div>
                        {currentUser.id === u.id && <Check className="w-3.5 h-3.5 text-[#d4af37]" />}
                      </button>
                    ))}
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
