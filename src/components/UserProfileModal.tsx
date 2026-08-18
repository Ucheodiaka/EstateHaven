import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PropertyCard } from './PropertyCard';
import {
  X,
  User,
  Building2,
  Heart,
  Calendar,
  ShieldCheck,
  Check,
  Eye,
  MessageSquare,
  Clock,
  ExternalLink,
  Trash2,
  AlertCircle,
  FileCheck
} from 'lucide-react';

export const UserProfileModal: React.FC = () => {
  const {
    t,
    activeModal,
    setActiveModal,
    currentUser,
    allUsers,
    switchUser,
    properties,
    favorites,
    bookings,
    recentViews,
    recentProperties,
    removeRecentView,
    clearRecentViews,
    openPropertyDetail,
    pendingApprovalsCount
  } = useApp();

  const [tab, setTab] = useState<'listings' | 'favorites' | 'bookings' | 'recent'>('listings');

  if (activeModal !== 'profile') return null;

  // Filter properties listed by current user (if agent/landlord) or all
  const myListedProperties = properties.filter(
    p => p.agent.id === currentUser.id || p.submittedBy?.userId === currentUser.id || currentUser.role === 'buyer'
  );

  const favoriteProperties = properties.filter(p => favorites.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0d0d0d] rounded-3xl shadow-2xl border border-[#1a1a1a] w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden text-[#e0e0e0]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#1f1f1f] flex items-center justify-between shrink-0 bg-[#080808]">
          <div className="flex items-center gap-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-12 h-12 rounded-2xl object-cover ring-1 ring-[#d4af37]/40"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-serif font-bold text-[#e0e0e0]">
                  {currentUser.name}
                </h3>
                {currentUser.verifiedBadge && (
                  <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
                )}
                {currentUser.role === 'admin' && (
                  <span className="bg-[#d4af37]/20 text-[#d4af37] text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border border-[#d4af37]/30">
                    Administrator
                  </span>
                )}
              </div>
              <p className="text-xs text-[#888888] capitalize">
                {currentUser.role} • {currentUser.email}
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveModal('none')}
            className="p-2 rounded-xl text-[#666666] hover:text-white hover:bg-[#151515]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Admin Quick Action Banner */}
        {currentUser.role === 'admin' && (
          <div className="px-6 py-3 bg-[#15130b] border-b border-[#d4af37]/30 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-xs text-[#d4af37]">
              <ShieldCheck className="w-4 h-4" />
              <span>
                <strong>Administrator Access:</strong> {pendingApprovalsCount} property listings currently in the compliance review queue.
              </span>
            </div>
            <button
              onClick={() => setActiveModal('admin_approvals')}
              className="px-3.5 py-1.5 bg-[#d4af37] text-black font-extrabold rounded-xl text-xs hover:bg-[#c5a028] transition-all shadow-md flex items-center gap-1.5"
            >
              <FileCheck className="w-3.5 h-3.5" />
              Open Verification Portal ({pendingApprovalsCount})
            </button>
          </div>
        )}

        {/* Role Switcher Banner */}
        <div className="p-3 bg-[#121210] border-b border-[#d4af37]/20 flex flex-wrap items-center justify-between px-6 gap-2">
          <span className="text-xs font-serif font-bold text-[#d4af37]">
            {t.switchUserRole}:
          </span>
          <div className="flex flex-wrap gap-2">
            {allUsers.map(u => (
              <button
                key={u.id}
                onClick={() => switchUser(u.id)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  currentUser.id === u.id
                    ? 'bg-[#d4af37] text-black shadow-sm'
                    : 'bg-[#1a1a1a] text-[#888888] border border-[#222222] hover:border-[#d4af37] hover:text-[#e0e0e0]'
                }`}
              >
                {u.name} ({u.role})
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#1f1f1f] px-6 bg-[#080808]">
          <button
            onClick={() => setTab('listings')}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
              tab === 'listings'
                ? 'border-[#d4af37] text-[#d4af37]'
                : 'border-transparent text-[#888888] hover:text-[#e0e0e0]'
            }`}
          >
            <Building2 className="w-4 h-4" />
            {t.myListings} ({myListedProperties.length})
          </button>

          <button
            onClick={() => setTab('favorites')}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
              tab === 'favorites'
                ? 'border-[#d4af37] text-[#d4af37]'
                : 'border-transparent text-[#888888] hover:text-[#e0e0e0]'
            }`}
          >
            <Heart className="w-4 h-4" />
            {t.savedFavorites} ({favoriteProperties.length})
          </button>

          <button
            onClick={() => setTab('bookings')}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
              tab === 'bookings'
                ? 'border-[#d4af37] text-[#d4af37]'
                : 'border-transparent text-[#888888] hover:text-[#e0e0e0]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            {t.myBookings} ({bookings.length})
          </button>

          <button
            onClick={() => setTab('recent')}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
              tab === 'recent'
                ? 'border-[#d4af37] text-[#d4af37]'
                : 'border-transparent text-[#888888] hover:text-[#e0e0e0]'
            }`}
          >
            <Clock className="w-4 h-4" />
            {t.recentViews} ({recentViews.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {tab === 'listings' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#888]">
                <span>Properties submitted by or assigned to your profile</span>
                {currentUser.role === 'admin' && (
                  <button
                    onClick={() => setActiveModal('admin_approvals')}
                    className="text-[#d4af37] hover:underline font-bold"
                  >
                    View All Admin Approvals →
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {myListedProperties.map(p => (
                  <div key={p.id} className="relative">
                    {/* Approval Status Overlay Ribbon */}
                    {p.approvalStatus && (
                      <div className="mb-2 flex items-center justify-between text-xs px-1">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase border flex items-center gap-1 ${
                          p.approvalStatus === 'approved'
                            ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                            : p.approvalStatus === 'pending_review'
                            ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                            : 'bg-red-500/15 text-red-400 border-red-500/30'
                        }`}>
                          {p.approvalStatus === 'approved' ? '✓ Marketplace Live' : p.approvalStatus === 'pending_review' ? '⏳ Under Compliance Review' : '⚠ Requires Correction'}
                        </span>
                        {p.documents && (
                          <span className="text-[11px] text-[#777]">
                            {p.documents.filter(d => d.verified).length}/{p.documents.length} Docs Certified
                          </span>
                        )}
                      </div>
                    )}
                    <PropertyCard property={p} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'favorites' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {favoriteProperties.length === 0 ? (
                <p className="text-xs text-[#666666] col-span-2 text-center py-8">
                  No saved favorites yet. Click the heart icon on any property card to save it.
                </p>
              ) : (
                favoriteProperties.map(p => (
                  <PropertyCard key={p.id} property={p} />
                ))
              )}
            </div>
          )}

          {tab === 'bookings' && (
            <div className="space-y-3">
              {bookings.map(b => (
                <div key={b.id} className="p-4 bg-[#121212] rounded-2xl border border-[#1f1f1f] flex items-center justify-between text-xs">
                  <div>
                    <span className="font-serif font-bold text-[#e0e0e0] block">{b.propertyTitle}</span>
                    <span className="text-[#888888]">{b.date} at {b.timeSlot} • {b.tourType}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full font-bold bg-[#1a2818] text-emerald-400 border border-emerald-500/30">
                    {b.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {tab === 'recent' && (
            <div>
              {recentViews.length === 0 ? (
                <p className="text-xs text-[#666666] text-center py-8">
                  No recently viewed properties yet. Explore listings to populate your offline cache.
                </p>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-[#1f1f1f]">
                    <span className="text-xs text-[#888888]">
                      {recentViews.length} properties cached locally in your browser storage.
                    </span>
                    <button
                      onClick={clearRecentViews}
                      className="text-xs text-[#888888] hover:text-red-400 flex items-center gap-1 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.clearRecentViews}</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recentViews.map(item => {
                      const prop = recentProperties.find(p => p.id === item.propertyId) || item.propertySnapshot;
                      return (
                        <div key={item.propertyId} className="relative">
                          <PropertyCard property={prop} />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

