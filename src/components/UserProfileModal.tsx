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
  MessageSquare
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
    openPropertyDetail
  } = useApp();

  const [tab, setTab] = useState<'listings' | 'favorites' | 'bookings'>('listings');

  if (activeModal !== 'profile') return null;

  // Filter properties listed by current user (if agent/landlord) or all
  const myListedProperties = properties.filter(
    p => p.agent.id === currentUser.id || currentUser.role === 'buyer'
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

        {/* Role Switcher Banner */}
        <div className="p-3 bg-[#121210] border-b border-[#d4af37]/20 flex items-center justify-between px-6">
          <span className="text-xs font-serif font-bold text-[#d4af37]">
            {t.switchUserRole}:
          </span>
          <div className="flex gap-2">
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
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {tab === 'listings' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myListedProperties.map(p => (
                <PropertyCard key={p.id} property={p} />
              ))}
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
        </div>

      </div>
    </div>
  );
};
