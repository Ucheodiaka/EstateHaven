import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Clock,
  Trash2,
  X,
  ExternalLink,
  Bed,
  Bath,
  Maximize2,
  MapPin,
  Eye,
  CheckCircle2,
  Compass,
  Calculator,
  MessageSquare,
  Calendar,
  Sparkles,
  Database,
  HardDrive
} from 'lucide-react';
import { Property } from '../types';

export const RecentViewsModal: React.FC = () => {
  const {
    t,
    activeModal,
    setActiveModal,
    recentViews,
    recentProperties,
    removeRecentView,
    clearRecentViews,
    openPropertyDetail,
    startNewConversation
  } = useApp();

  if (activeModal !== 'recent_views') return null;

  const formatTimeAgo = (isoString: string) => {
    try {
      const now = Date.now();
      const past = new Date(isoString).getTime();
      const diffMs = now - past;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMins / 60);
      const diffDays = Math.floor(diffHours / 24);

      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      return `${diffDays}d ago`;
    } catch {
      return 'Recently';
    }
  };

  const handleOpenProperty = (property: Property) => {
    openPropertyDetail(property);
  };

  const handleContactAgent = (e: React.MouseEvent, property: Property) => {
    e.stopPropagation();
    startNewConversation(
      property,
      `Hello! I recently viewed "${property.title}" and would like more information.`
    );
    setActiveModal('messages');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div
        className="relative w-full max-w-4xl bg-[#0a0a0a] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden my-8 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#1c1c1c] bg-[#0d0d0d] flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-[#e0e0e0] tracking-tight">
                  {t.recentViews}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#141414] text-[#d4af37] border border-[#282828]">
                  {recentViews.length} Cached
                </span>
              </div>
              <p className="text-xs text-[#888888] mt-0.5 flex items-center gap-1.5">
                <HardDrive className="w-3 h-3 text-[#d4af37]" />
                <span>Instant local cache • 100% resilient offline access</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {recentViews.length > 0 && (
              <button
                onClick={clearRecentViews}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#888888] hover:text-red-400 hover:bg-red-950/20 border border-[#222222] hover:border-red-900/40 transition-colors"
                title="Clear all recent views cache"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.clearRecentViews}</span>
              </button>
            )}
            <button
              onClick={() => setActiveModal('none')}
              className="p-2 rounded-xl text-[#888888] hover:text-[#e0e0e0] hover:bg-[#191919] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {/* Storage & Offline Status Banner */}
          <div className="bg-[#121212] border border-[#1f1f1f] rounded-2xl p-3.5 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <div className="text-[#a0a0a0]">
                <span className="font-semibold text-[#e0e0e0]">Offline Resilience Active:</span> Listings, photos, and interaction snapshots are preserved in your browser's persistent storage.
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium text-[#888888] bg-[#0a0a0a] px-2.5 py-1 rounded-lg border border-[#222222]">
              <Database className="w-3 h-3 text-[#d4af37]" />
              <span>Storage: LocalStorage</span>
            </div>
          </div>

          {recentViews.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-16 h-16 rounded-full bg-[#141414] border border-[#222222] flex items-center justify-center mx-auto mb-4 text-[#666666]">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-[#e0e0e0] mb-1">
                No Recently Viewed Properties
              </h3>
              <p className="text-xs text-[#888888] max-w-sm mx-auto mb-6">
                Browse real estate listings across EstateHaven to build your personal instant-access offline history.
              </p>
              <button
                onClick={() => setActiveModal('none')}
                className="px-5 py-2.5 bg-[#d4af37] hover:bg-[#c5a028] text-black text-xs font-bold rounded-xl transition-all shadow-md"
              >
                {t.navExplore}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentViews.map((item) => {
                const property =
                  recentProperties.find((p) => p.id === item.propertyId) ||
                  item.propertySnapshot;
                const heroImg =
                  property.images[0]?.url ||
                  'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80';

                return (
                  <div
                    key={item.propertyId}
                    onClick={() => handleOpenProperty(property)}
                    className="group bg-[#0e0e0e] hover:bg-[#141414] border border-[#1f1f1f] hover:border-[#d4af37]/50 rounded-2xl p-3.5 transition-all cursor-pointer flex flex-col justify-between relative shadow-lg"
                  >
                    {/* Top Row: Thumbnail & Main Info */}
                    <div className="flex gap-3.5">
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#050505] shrink-0">
                        <img
                          src={heroImg}
                          alt={property.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span
                          className={`absolute top-1.5 left-1.5 px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                            property.listingType === 'rent'
                              ? 'bg-[#d4af37] text-black'
                              : 'bg-amber-600 text-white'
                          }`}
                        >
                          {property.listingType === 'rent' ? 'Rent' : 'Sale'}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-sm font-bold text-[#e0e0e0] truncate group-hover:text-[#d4af37] transition-colors">
                              {property.title}
                            </h4>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                removeRecentView(item.propertyId);
                              }}
                              className="text-[#666666] hover:text-red-400 p-1 rounded-lg hover:bg-[#1a1a1a] transition-colors shrink-0"
                              title="Remove from history"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <p className="text-xs text-[#888888] flex items-center gap-1 mt-0.5 truncate">
                            <MapPin className="w-3 h-3 text-[#d4af37] shrink-0" />
                            <span className="truncate">{property.city}, {property.state}</span>
                          </p>

                          <div className="text-sm font-extrabold text-[#d4af37] mt-1.5">
                            ₦{property.price.toLocaleString()}
                            {property.listingType === 'rent' ? '/mo' : ''}
                          </div>
                        </div>

                        {/* Specs */}
                        <div className="flex items-center gap-3 text-[11px] text-[#a0a0a0] mt-1">
                          <span className="flex items-center gap-1">
                            <Bed className="w-3 h-3 text-[#888888]" /> {property.bedrooms} beds
                          </span>
                          <span className="flex items-center gap-1">
                            <Bath className="w-3 h-3 text-[#888888]" /> {property.bathrooms} baths
                          </span>
                          <span className="flex items-center gap-1">
                            <Maximize2 className="w-3 h-3 text-[#888888]" /> {property.sqft.toLocaleString()} sqft
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Interaction Tag Badges & Time */}
                    <div className="mt-3 pt-2.5 border-t border-[#1a1a1a] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-[#161616] text-[#888888] text-[10px] font-medium border border-[#242424] flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5 text-[#d4af37]" />
                          {formatTimeAgo(item.viewedAt)}
                        </span>

                        {item.interactions?.viewed3DTour && (
                          <span className="px-2 py-0.5 rounded-md bg-[#d4af37]/10 text-[#d4af37] text-[10px] font-bold border border-[#d4af37]/30 flex items-center gap-1">
                            <Compass className="w-2.5 h-2.5" /> 3D Tour
                          </span>
                        )}

                        {item.interactions?.calculatedMortgage && (
                          <span className="px-2 py-0.5 rounded-md bg-sky-950/40 text-sky-400 text-[10px] font-semibold border border-sky-800/40 flex items-center gap-1">
                            <Calculator className="w-2.5 h-2.5" /> Calculator
                          </span>
                        )}

                        {item.interactions?.scheduledTour && (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-950/40 text-emerald-400 text-[10px] font-semibold border border-emerald-800/40 flex items-center gap-1">
                            <Calendar className="w-2.5 h-2.5" /> Scheduled
                          </span>
                        )}

                        {item.interactions?.contactedAgent && (
                          <span className="px-2 py-0.5 rounded-md bg-purple-950/40 text-purple-400 text-[10px] font-semibold border border-purple-800/40 flex items-center gap-1">
                            <MessageSquare className="w-2.5 h-2.5" /> Contacted
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => handleContactAgent(e, property)}
                          className="p-1.5 rounded-lg bg-[#181818] hover:bg-[#222222] text-[#e0e0e0] text-xs font-semibold flex items-center gap-1 transition-colors border border-[#282828]"
                          title="Message Agent"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#d4af37]" />
                        </button>
                        <span className="text-[11px] font-bold text-[#d4af37] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                          <span>View</span>
                          <ExternalLink className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#1c1c1c] bg-[#0d0d0d] flex items-center justify-between text-xs text-[#888888]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Cached items remain immediately accessible even upon page refresh</span>
          </span>
          <button
            onClick={() => setActiveModal('none')}
            className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#252525] text-[#e0e0e0] font-semibold rounded-xl transition-colors border border-[#2a2a2a]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
