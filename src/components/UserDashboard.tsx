import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserDashboardTab, Property, ViewingBooking, SavedSearch, Conversation } from '../types';
import { PropertyCard } from './PropertyCard';
import { AgentCredentialsManager } from './AgentCredentialsManager';
import { UserLoginView } from './UserLoginView';
import {
  User,
  Heart,
  Calendar,
  MessageSquare,
  Bell,
  Building2,
  Clock,
  Settings,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  Trash2,
  ArrowRight,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  Send,
  Eye,
  SlidersHorizontal,
  RefreshCw,
  FileCheck,
  Award,
  LogOut
} from 'lucide-react';

export const UserDashboard: React.FC = () => {
  const {
    currentUser,
    allUsers,
    isUserLoggedIn,
    logoutUser,
    userDashboardTab,
    setUserDashboardTab,
    properties,
    favorites,
    toggleFavorite,
    bookings,
    cancelBooking,
    conversations,
    messages,
    activeConversationId,
    setActiveConversationId,
    sendMessage,
    savedSearches,
    deleteSavedSearch,
    toggleSearchAlerts,
    simulateNewPropertyAlert,
    recentViews,
    clearRecentViews,
    removeRecentView,
    openPropertyDetail,
    setActiveModal,
    navigateTo,
    agentCredentials,
    t
  } = useApp();

  const [messageInput, setMessageInput] = useState('');

  // If user is not logged in, render the dedicated Resident & Realtor login view
  if (!isUserLoggedIn) {
    return <UserLoginView />;
  }

  // Favorited properties
  const favoritedProperties = properties.filter(p => favorites.includes(p.id));

  // User's own listings (if agent or landlord, or matching submittedBy / agent ID)
  const myListedProperties = properties.filter(
    p => p.submittedBy?.userId === currentUser.id || p.agent.id === currentUser.id
  );

  // My submitted credentials
  const myCredentials = agentCredentials.filter(c => c.agentId === currentUser.id);
  const pendingCredsCount = myCredentials.filter(c => c.status === 'pending').length;

  // Active conversation for embedded messaging tab
  const activeChat = conversations.find(c => c.id === (activeConversationId || conversations[0]?.id));
  const currentChatMessages = messages.filter(m => m.conversationId === activeChat?.id);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeChat) return;
    sendMessage(activeChat.id, messageInput.trim());
    setMessageInput('');
  };

  const tabs: { id: UserDashboardTab; label: string; icon: any; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'saved', label: 'Saved Favorites', icon: Heart, badge: favorites.length },
    { id: 'bookings', label: 'Tours & Viewings', icon: Calendar, badge: bookings.length },
    { id: 'messages', label: 'Messages & Inquiries', icon: MessageSquare, badge: conversations.reduce((acc, c) => acc + c.unreadCount, 0) },
    { id: 'alerts', label: 'Property Alerts', icon: Bell, badge: savedSearches.length },
    { id: 'listings', label: 'My Listed Properties', icon: Building2, badge: myListedProperties.length },
    { id: 'credentials', label: 'Agent Credentials & Gold Shield', icon: Award, badge: pendingCredsCount > 0 ? pendingCredsCount : (currentUser.verifiedBadge ? undefined : 1) },
    { id: 'history', label: 'Browsing History', icon: Clock, badge: recentViews.length },
    { id: 'settings', label: 'Account & Preferences', icon: Settings }
  ];

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 1. TOP USER GREETING & PROFILE BANNER */}
      <div className="p-6 sm:p-8 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#d4af37]/5 blur-[90px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#d4af37]/40 shadow-lg"
              />
              {currentUser.verifiedBadge && (
                <div className="absolute -bottom-1 -right-1 p-1 bg-[#d4af37] text-black rounded-full shadow-md" title="Verified User">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#f5f5f5]">
                  {currentUser.name}
                </h1>
                <span className="px-2.5 py-0.5 bg-[#1a1a1a] text-[#d4af37] text-[11px] font-bold uppercase tracking-wider rounded-lg border border-[#d4af37]/30">
                  {currentUser.role}
                </span>
              </div>
              <p className="text-xs text-[#888888] flex items-center gap-3">
                <span>{currentUser.email}</span>
                <span>•</span>
                <span>{currentUser.phone}</span>
              </p>
              <p className="text-xs text-[#aaa] max-w-xl line-clamp-1 font-light">
                {currentUser.bio}
              </p>
            </div>
          </div>

          {/* Quick Actions & Auth Controls */}
          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <button
              onClick={() => setActiveModal('post_property')}
              className="px-4 py-2 bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold text-xs rounded-xl shadow-lg flex items-center gap-1.5 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List New Property</span>
            </button>
            <button
              onClick={() => navigateTo('explore')}
              className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#252525] text-[#e0e0e0] font-semibold text-xs rounded-xl border border-[#333] transition-colors"
            >
              Browse Marketplace
            </button>

            <button
              onClick={logoutUser}
              className="px-3.5 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-xs rounded-xl border border-red-500/30 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Sign out of account"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>

        </div>
      </div>

      {/* 2. DASHBOARD TAB NAVIGATION */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#1c1c1c] scrollbar-none">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = userDashboardTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setUserDashboardTab(tab.id)}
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

      {/* 3. TAB CONTENT VIEWS */}

      {/* OVERVIEW TAB */}
      {userDashboardTab === 'overview' && (
        <div className="space-y-8">
          
          {/* Quick Stat Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div
              onClick={() => setUserDashboardTab('saved')}
              className="p-5 bg-[#0d0d0d] rounded-2xl border border-[#1c1c1c] hover:border-[#d4af37]/40 cursor-pointer transition-all space-y-1"
            >
              <div className="flex items-center justify-between text-[#888]">
                <span className="text-xs font-semibold">Saved Favorites</span>
                <Heart className="w-4 h-4 text-rose-500" />
              </div>
              <span className="text-2xl font-serif font-bold text-[#f5f5f5] block">
                {favorites.length}
              </span>
              <span className="text-[11px] text-[#666]">Saved for review</span>
            </div>

            <div
              onClick={() => setUserDashboardTab('bookings')}
              className="p-5 bg-[#0d0d0d] rounded-2xl border border-[#1c1c1c] hover:border-[#d4af37]/40 cursor-pointer transition-all space-y-1"
            >
              <div className="flex items-center justify-between text-[#888]">
                <span className="text-xs font-semibold">Scheduled Tours</span>
                <Calendar className="w-4 h-4 text-[#d4af37]" />
              </div>
              <span className="text-2xl font-serif font-bold text-[#f5f5f5] block">
                {bookings.length}
              </span>
              <span className="text-[11px] text-[#666]">In-person & Video</span>
            </div>

            <div
              onClick={() => setUserDashboardTab('messages')}
              className="p-5 bg-[#0d0d0d] rounded-2xl border border-[#1c1c1c] hover:border-[#d4af37]/40 cursor-pointer transition-all space-y-1"
            >
              <div className="flex items-center justify-between text-[#888]">
                <span className="text-xs font-semibold">Inquiries / Chats</span>
                <MessageSquare className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-2xl font-serif font-bold text-[#f5f5f5] block">
                {conversations.length}
              </span>
              <span className="text-[11px] text-[#666]">
                {conversations.reduce((acc, c) => acc + c.unreadCount, 0)} unread
              </span>
            </div>

            <div
              onClick={() => setUserDashboardTab('listings')}
              className="p-5 bg-[#0d0d0d] rounded-2xl border border-[#1c1c1c] hover:border-[#d4af37]/40 cursor-pointer transition-all space-y-1"
            >
              <div className="flex items-center justify-between text-[#888]">
                <span className="text-xs font-semibold">My Listed Properties</span>
                <Building2 className="w-4 h-4 text-indigo-400" />
              </div>
              <span className="text-2xl font-serif font-bold text-[#f5f5f5] block">
                {myListedProperties.length}
              </span>
              <span className="text-[11px] text-[#666]">Active & Pending</span>
            </div>
          </div>

          {/* Quick Sections: Upcoming Tour & Favorite Highlights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Upcoming Tours Preview */}
            <div className="p-6 bg-[#0d0d0d] rounded-3xl border border-[#1c1c1c] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-serif font-bold text-[#f0f0f0] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#d4af37]" /> Upcoming Viewing Tours
                </h3>
                <button
                  onClick={() => setUserDashboardTab('bookings')}
                  className="text-xs text-[#d4af37] font-semibold hover:underline"
                >
                  View All ({bookings.length})
                </button>
              </div>

              {bookings.length === 0 ? (
                <div className="p-8 text-center bg-[#070707] rounded-2xl border border-[#181818] space-y-2">
                  <Calendar className="w-8 h-8 text-[#555] mx-auto" />
                  <p className="text-xs text-[#888]">No scheduled property viewings yet.</p>
                  <button
                    onClick={() => navigateTo('explore')}
                    className="text-xs font-bold text-[#d4af37] hover:underline"
                  >
                    Explore homes to schedule a tour →
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {bookings.slice(0, 2).map(b => (
                    <div key={b.id} className="p-4 bg-[#141414] rounded-2xl border border-[#222] flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img src={b.propertyImage} alt={b.propertyTitle} className="w-14 h-14 rounded-xl object-cover" />
                        <div>
                          <h4 className="text-xs font-bold text-[#f0f0f0] line-clamp-1">{b.propertyTitle}</h4>
                          <p className="text-[11px] text-[#888]">{b.date} at {b.timeSlot} • {b.tourType === 'in_person' ? 'In-Person Tour' : 'HD Video Tour'}</p>
                          <span className="text-[10px] text-[#d4af37] font-semibold">Agent: {b.agentName}</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold rounded-lg uppercase">
                        {b.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Properties Preview */}
            <div className="p-6 bg-[#0d0d0d] rounded-3xl border border-[#1c1c1c] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-serif font-bold text-[#f0f0f0] flex items-center gap-2">
                  <Heart className="w-4 h-4 text-rose-500" /> Saved Homes Highlights
                </h3>
                <button
                  onClick={() => setUserDashboardTab('saved')}
                  className="text-xs text-[#d4af37] font-semibold hover:underline"
                >
                  View All ({favorites.length})
                </button>
              </div>

              {favoritedProperties.length === 0 ? (
                <div className="p-8 text-center bg-[#070707] rounded-2xl border border-[#181818] space-y-2">
                  <Heart className="w-8 h-8 text-[#555] mx-auto" />
                  <p className="text-xs text-[#888]">You have no saved favorites yet.</p>
                  <button
                    onClick={() => navigateTo('explore')}
                    className="text-xs font-bold text-[#d4af37] hover:underline"
                  >
                    Search homes and click the heart icon →
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {favoritedProperties.slice(0, 2).map(p => (
                    <div
                      key={p.id}
                      onClick={() => openPropertyDetail(p)}
                      className="p-3 bg-[#141414] hover:bg-[#1a1a1a] rounded-2xl border border-[#222] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <img src={p.images[0]?.url} alt={p.title} className="w-14 h-14 rounded-xl object-cover" />
                        <div>
                          <h4 className="text-xs font-bold text-[#f0f0f0] line-clamp-1">{p.title}</h4>
                          <p className="text-[11px] text-[#888]">{p.address}, {p.city}</p>
                          <span className="text-xs font-serif font-bold text-[#d4af37]">
                            ₦{p.price.toLocaleString()} {p.listingType === 'rent' ? '/ yr' : ''}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(p.id);
                        }}
                        className="p-2 text-rose-400 hover:text-rose-300"
                        title="Remove Favorite"
                      >
                        <Heart className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* SAVED FAVORITES TAB */}
      {userDashboardTab === 'saved' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
                Saved Favorites ({favoritedProperties.length})
              </h2>
              <p className="text-xs text-[#888]">Properties you have bookmarked for quick comparison and review.</p>
            </div>
            <button
              onClick={() => navigateTo('explore')}
              className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#252525] text-xs font-semibold text-[#d4af37] rounded-xl border border-[#d4af37]/30 transition-colors"
            >
              Explore More Homes
            </button>
          </div>

          {favoritedProperties.length === 0 ? (
            <div className="p-16 text-center bg-[#0d0d0d] rounded-3xl border border-[#1c1c1c] space-y-3">
              <Heart className="w-12 h-12 text-[#444] mx-auto" />
              <h3 className="text-base font-serif text-[#e0e0e0]">No Saved Homes Yet</h3>
              <p className="text-xs text-[#888] max-w-sm mx-auto">
                Explore luxury properties across Lagos and Abuja, then click the heart icon on any card to save it here.
              </p>
              <button
                onClick={() => navigateTo('explore')}
                className="px-5 py-2.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg hover:bg-[#c5a028] transition-colors"
              >
                Go to Marketplace
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoritedProperties.map(p => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TOURS & BOOKINGS TAB */}
      {userDashboardTab === 'bookings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
                Scheduled Viewings & Tours ({bookings.length})
              </h2>
              <p className="text-xs text-[#888]">Track your upcoming and past in-person walkthroughs and live HD video tours.</p>
            </div>
            <button
              onClick={() => setActiveModal('calendar')}
              className="px-4 py-2 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5"
            >
              <PlusCircle className="w-3.5 h-3.5" /> Book Another Tour
            </button>
          </div>

          {bookings.length === 0 ? (
            <div className="p-16 text-center bg-[#0d0d0d] rounded-3xl border border-[#1c1c1c] space-y-3">
              <Calendar className="w-12 h-12 text-[#444] mx-auto" />
              <h3 className="text-base font-serif text-[#e0e0e0]">No Active Bookings</h3>
              <p className="text-xs text-[#888] max-w-sm mx-auto">
                Schedule a private inspection with certified agents with Google Calendar sync.
              </p>
              <button
                onClick={() => setActiveModal('calendar')}
                className="px-5 py-2.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg"
              >
                Open Viewing Scheduler
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookings.map(b => (
                <div key={b.id} className="p-5 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] space-y-4 shadow-lg">
                  <div className="flex items-start gap-4">
                    <img src={b.propertyImage} alt={b.propertyTitle} className="w-20 h-20 rounded-2xl object-cover border border-[#222]" />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold rounded-lg uppercase">
                          {b.status}
                        </span>
                        <span className="text-[10px] text-[#777]">ID: #{b.id.slice(-6)}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#f0f0f0] line-clamp-1">{b.propertyTitle}</h3>
                      <p className="text-xs text-[#888] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#d4af37]" /> {b.propertyAddress}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-[#141414] rounded-2xl border border-[#222] grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-[#777] block">Inspection Date:</span>
                      <span className="font-bold text-[#f0f0f0]">{b.date} ({b.timeSlot})</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#777] block">Inspection Format:</span>
                      <span className="font-bold text-[#d4af37]">{b.tourType === 'in_person' ? '🏢 In-Person On-Site' : '📹 4K HD Video Walkthrough'}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#1a1a1a]">
                    <div className="text-xs text-[#888]">
                      <span>Host: </span>
                      <strong className="text-[#f0f0f0]">{b.agentName}</strong>
                    </div>
                    <button
                      onClick={() => cancelBooking(b.id)}
                      className="px-3 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-semibold rounded-xl border border-red-500/20 transition-colors"
                    >
                      Cancel Tour
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MESSAGES & INQUIRIES TAB */}
      {userDashboardTab === 'messages' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
              Messages & Realtor Inquiries
            </h2>
            <p className="text-xs text-[#888]">Direct encrypted communication with verified landlords and listing agents.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] overflow-hidden min-h-[500px]">
            
            {/* Conversation list */}
            <div className="lg:col-span-4 border-r border-[#1a1a1a] p-4 space-y-2">
              <span className="text-xs font-bold text-[#888] uppercase tracking-wider block px-2 mb-2">
                Conversations ({conversations.length})
              </span>
              {conversations.map(c => (
                <div
                  key={c.id}
                  onClick={() => setActiveConversationId(c.id)}
                  className={`p-3 rounded-2xl cursor-pointer transition-all ${
                    activeChat?.id === c.id
                      ? 'bg-[#1a1a1a] border border-[#d4af37]/40 shadow-sm'
                      : 'hover:bg-[#141414] border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={c.participantAvatar} alt={c.participantName} className="w-10 h-10 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#f0f0f0] truncate">{c.participantName}</span>
                        <span className="text-[10px] text-[#777]">{c.lastMessageTime}</span>
                      </div>
                      <p className="text-[11px] text-[#888] truncate">{c.propertyTitle}</p>
                      <p className="text-xs text-[#aaa] truncate mt-0.5 font-light">{c.lastMessage}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Active chat pane */}
            <div className="lg:col-span-8 flex flex-col justify-between p-6">
              {activeChat ? (
                <>
                  {/* Chat header */}
                  <div className="flex items-center justify-between pb-4 border-b border-[#1c1c1c]">
                    <div className="flex items-center gap-3">
                      <img src={activeChat.participantAvatar} alt={activeChat.participantName} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <h4 className="text-sm font-bold text-[#f0f0f0]">{activeChat.participantName}</h4>
                        <span className="text-[10px] text-[#d4af37] font-semibold">{activeChat.participantRole} • Regarding: {activeChat.propertyTitle}</span>
                      </div>
                    </div>
                    <span className="text-xs font-serif font-bold text-[#d4af37]">
                      ₦{activeChat.propertyPrice.toLocaleString()}
                    </span>
                  </div>

                  {/* Messages scroll */}
                  <div className="flex-1 py-6 space-y-4 overflow-y-auto max-h-[350px]">
                    {currentChatMessages.map(m => {
                      const isMe = m.senderId === currentUser.id;
                      return (
                        <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-md p-3.5 rounded-2xl text-xs space-y-1 ${
                            isMe
                              ? 'bg-[#d4af37] text-black font-medium rounded-br-none'
                              : 'bg-[#181818] text-[#e0e0e0] border border-[#262626] rounded-bl-none'
                          }`}>
                            <p>{m.text}</p>
                            <span className={`text-[9px] block text-right ${isMe ? 'text-black/70' : 'text-[#666]'}`}>
                              {m.timestamp}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Message input */}
                  <form onSubmit={handleSendMessage} className="flex items-center gap-2 pt-4 border-t border-[#1c1c1c]">
                    <input
                      type="text"
                      placeholder="Type your message or inquiry..."
                      value={messageInput}
                      onChange={e => setMessageInput(e.target.value)}
                      className="flex-1 px-4 py-2.5 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:outline-none focus:border-[#d4af37]"
                    />
                    <button
                      type="submit"
                      className="p-2.5 bg-[#d4af37] text-black rounded-xl hover:bg-[#c5a028] transition-colors shadow-md"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex items-center justify-center h-full text-xs text-[#666]">
                  Select a conversation from the left pane to view messages.
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* PROPERTY ALERTS (SAVED SEARCHES) TAB */}
      {userDashboardTab === 'alerts' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
                Property Alerts & Saved Searches ({savedSearches.length})
              </h2>
              <p className="text-xs text-[#888]">Instant email and push notifications when new matching properties are verified.</p>
            </div>
            <button
              onClick={() => simulateNewPropertyAlert()}
              className="px-4 py-2 bg-[#202020] hover:bg-[#2a2a2a] text-[#d4af37] text-xs font-semibold rounded-xl border border-[#d4af37]/30 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> Simulate Match Alert
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedSearches.map(s => (
              <div key={s.id} className="p-5 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#f0f0f0]">{s.name}</h3>
                  <span className="px-2.5 py-0.5 bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/20 text-[10px] font-bold rounded-lg">
                    {s.lastMatchedCount} Matches
                  </span>
                </div>

                <div className="p-3 bg-[#141414] rounded-2xl border border-[#222] text-xs space-y-1 text-[#aaa]">
                  <p>Query: <strong className="text-[#f0f0f0]">{s.criteria.searchQuery || 'Any location'}</strong></p>
                  <p>Type: <strong className="text-[#f0f0f0]">{s.criteria.listingType.toUpperCase()}</strong></p>
                  <p>Max Budget: <strong className="text-[#d4af37]">₦{s.criteria.maxPrice.toLocaleString()}</strong></p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#1a1a1a]">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleSearchAlerts(s.id, 'email')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                        s.emailAlerts ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-[#1a1a1a] text-[#666]'
                      }`}
                    >
                      ✉️ Email Alerts: {s.emailAlerts ? 'ON' : 'OFF'}
                    </button>
                    <button
                      onClick={() => toggleSearchAlerts(s.id, 'push')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                        s.pushAlerts ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30' : 'bg-[#1a1a1a] text-[#666]'
                      }`}
                    >
                      🔔 Push: {s.pushAlerts ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  <button
                    onClick={() => deleteSavedSearch(s.id)}
                    className="p-1.5 text-[#666] hover:text-red-400"
                    title="Delete Saved Search"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MY LISTED PROPERTIES TAB */}
      {userDashboardTab === 'listings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
                My Listed Properties ({myListedProperties.length})
              </h2>
              <p className="text-xs text-[#888]">Properties submitted by you with verification status, title documents, and views analytics.</p>
            </div>
            <button
              onClick={() => setActiveModal('post_property')}
              className="px-4 py-2 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5"
            >
              <PlusCircle className="w-3.5 h-3.5" /> Post New Property
            </button>
          </div>

          {myListedProperties.length === 0 ? (
            <div className="p-16 text-center bg-[#0d0d0d] rounded-3xl border border-[#1c1c1c] space-y-3">
              <Building2 className="w-12 h-12 text-[#444] mx-auto" />
              <h3 className="text-base font-serif text-[#e0e0e0]">No Properties Listed Yet</h3>
              <p className="text-xs text-[#888] max-w-sm mx-auto">
                Post your luxury apartments, duplexes, or villas with title documents to get verified by administrators.
              </p>
              <button
                onClick={() => setActiveModal('post_property')}
                className="px-5 py-2.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg"
              >
                List a Property
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {myListedProperties.map(p => {
                const status = p.approvalStatus || 'approved';
                return (
                  <div key={p.id} className="p-5 bg-[#0d0d0d] rounded-3xl border border-[#1f1f1f] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                      <img src={p.images[0]?.url} alt={p.title} className="w-20 h-20 rounded-2xl object-cover border border-[#222]" />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-[#f0f0f0]">{p.title}</h3>
                          {status === 'approved' && (
                            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold rounded-lg uppercase">
                              ✓ Approved & Live
                            </span>
                          )}
                          {status === 'pending_review' && (
                            <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-bold rounded-lg uppercase">
                              ⏳ Under Admin Review
                            </span>
                          )}
                          {status === 'rejected' && (
                            <span className="px-2 py-0.5 bg-red-500/10 text-red-400 border border-red-500/30 text-[10px] font-bold rounded-lg uppercase">
                              ✕ Revision Required
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#888]">{p.address}, {p.city}</p>
                        <span className="text-xs font-serif font-bold text-[#d4af37]">
                          ₦{p.price.toLocaleString()} {p.listingType === 'rent' ? '/ yr' : ''}
                        </span>
                        {p.rejectionReason && (
                          <div className="p-2 bg-red-500/10 border border-red-500/20 rounded-xl text-[11px] text-red-300 mt-2">
                            <strong>Admin Feedback:</strong> {p.rejectionReason}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right text-xs text-[#888]">
                        <span className="block font-bold text-[#f0f0f0]">{p.viewsCount} Views</span>
                        <span className="text-[10px]">{p.documents?.length || 0} Title Docs Attached</span>
                      </div>
                      <button
                        onClick={() => openPropertyDetail(p)}
                        className="px-3.5 py-2 bg-[#1a1a1a] hover:bg-[#252525] text-xs font-semibold text-[#e0e0e0] rounded-xl border border-[#333]"
                      >
                        Preview Listing
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* BROWSING HISTORY TAB */}
      {userDashboardTab === 'history' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
                Browsing History & Interactions ({recentViews.length})
              </h2>
              <p className="text-xs text-[#888]">Tracked properties you inspected, calculated mortgages for, or booked tours.</p>
            </div>
            {recentViews.length > 0 && (
              <button
                onClick={clearRecentViews}
                className="px-3.5 py-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs font-semibold rounded-xl border border-red-500/20"
              >
                Clear History
              </button>
            )}
          </div>

          {recentViews.length === 0 ? (
            <div className="p-16 text-center bg-[#0d0d0d] rounded-3xl border border-[#1c1c1c] space-y-3">
              <Clock className="w-12 h-12 text-[#444] mx-auto" />
              <h3 className="text-base font-serif text-[#e0e0e0]">No Browsing History</h3>
              <p className="text-xs text-[#888] max-w-sm mx-auto">
                As you browse listings on EstateHaven, your history and interactions will be remembered here.
              </p>
              <button
                onClick={() => navigateTo('explore')}
                className="px-5 py-2.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg"
              >
                Browse Marketplace
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentViews.map(rv => (
                <div key={rv.propertyId} className="relative">
                  <PropertyCard property={rv.propertySnapshot} />
                  <button
                    onClick={() => removeRecentView(rv.propertyId)}
                    className="absolute top-3 right-12 z-20 p-1.5 bg-black/80 hover:bg-black text-[#888] hover:text-red-400 rounded-full backdrop-blur-md"
                    title="Remove from history"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* AGENT CREDENTIALS & GOLD SHIELD TAB */}
      {userDashboardTab === 'credentials' && (
        <AgentCredentialsManager />
      )}

      {/* ACCOUNT & PREFERENCES TAB */}
      {userDashboardTab === 'settings' && (
        <div className="space-y-6 max-w-2xl bg-[#0d0d0d] p-6 sm:p-8 rounded-3xl border border-[#1f1f1f]">
          <h2 className="text-xl font-serif font-bold text-[#f0f0f0]">
            Account Profile & Preferences
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-[#888] uppercase block mb-1">Full Name</label>
              <input
                type="text"
                defaultValue={currentUser.name}
                className="w-full p-2.5 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#888] uppercase block mb-1">Email Address</label>
              <input
                type="email"
                defaultValue={currentUser.email}
                className="w-full p-2.5 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#888] uppercase block mb-1">Phone Number</label>
              <input
                type="text"
                defaultValue={currentUser.phone}
                className="w-full p-2.5 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#888] uppercase block mb-1">Bio / Agency Information</label>
              <textarea
                rows={3}
                defaultValue={currentUser.bio}
                className="w-full p-2.5 bg-[#141414] border border-[#262626] rounded-xl text-xs text-[#e0e0e0]"
              />
            </div>

            <div className="pt-4 border-t border-[#1c1c1c] flex items-center justify-between">
              <span className="text-xs text-[#888]">Role: <strong className="text-[#d4af37] uppercase">{currentUser.role}</strong></span>
              <button
                type="button"
                className="px-5 py-2.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg hover:bg-[#c5a028] transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
