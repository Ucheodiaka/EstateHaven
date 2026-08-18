import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Clock, ExternalLink, ChevronRight, X, Sparkles, HardDrive, Compass, ChevronLeft } from 'lucide-react';
import { Property } from '../types';

export const RecentViewsStrip: React.FC = () => {
  const {
    t,
    recentViews,
    recentProperties,
    openPropertyDetail,
    setActiveModal
  } = useApp();

  const [isMinimized, setIsMinimized] = useState(false);

  if (recentViews.length === 0) return null;

  const formatTimeAgo = (isoString: string) => {
    try {
      const now = Date.now();
      const past = new Date(isoString).getTime();
      const diffMs = now - past;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMins / 60);

      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      return `${Math.floor(diffHours / 24)}d ago`;
    } catch {
      return 'Recently';
    }
  };

  if (isMinimized) {
    return (
      <div className="mb-4">
        <button
          onClick={() => setIsMinimized(false)}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d0d0d] border border-[#222222] hover:border-[#d4af37]/50 text-xs text-[#a0a0a0] hover:text-[#e0e0e0] transition-all shadow-md group"
        >
          <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>Show {recentViews.length} Recently Viewed Properties</span>
          <ChevronRight className="w-3 h-3 text-[#666666] group-hover:text-[#d4af37] group-hover:translate-x-0.5 transition-all" />
        </button>
      </div>
    );
  }

  return (
    <div className="mb-6 bg-[#0c0c0c] border border-[#1e1e1e] rounded-2xl p-3.5 shadow-xl transition-all">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/20">
            <Clock className="w-3.5 h-3.5" />
          </div>
          <h3 className="text-xs font-bold text-[#e0e0e0] uppercase tracking-wider">
            {t.recentViews}
          </h3>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#161616] text-[#d4af37] border border-[#282828]">
            {recentViews.length}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-[#777777]">
            • <HardDrive className="w-2.5 h-2.5 text-[#d4af37]" /> Offline Cached
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveModal('recent_views')}
            className="text-xs font-semibold text-[#d4af37] hover:underline flex items-center gap-1 transition-colors"
          >
            <span>View All History</span>
            <ExternalLink className="w-3 h-3" />
          </button>
          <button
            onClick={() => setIsMinimized(true)}
            className="p-1 text-[#666666] hover:text-[#e0e0e0] rounded-md hover:bg-[#181818] transition-colors"
            title="Minimize"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-[#252525] scrollbar-track-transparent">
        {recentViews.slice(0, 8).map((item) => {
          const property =
            recentProperties.find((p) => p.id === item.propertyId) ||
            item.propertySnapshot;
          const heroImg =
            property.images[0]?.url ||
            'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80';

          return (
            <div
              key={item.propertyId}
              onClick={() => openPropertyDetail(property)}
              className="group shrink-0 w-52 bg-[#121212] hover:bg-[#181818] border border-[#202020] hover:border-[#d4af37]/60 rounded-xl p-2.5 cursor-pointer transition-all shadow-md flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#050505] mb-2">
                <img
                  src={heroImg}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  className={`absolute top-1 left-1 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                    property.listingType === 'rent'
                      ? 'bg-[#d4af37] text-black'
                      : 'bg-amber-600 text-white'
                  }`}
                >
                  {property.listingType === 'rent' ? 'Rent' : 'Sale'}
                </span>

                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[9px] font-medium bg-[#080808]/80 text-[#a0a0a0] backdrop-blur-sm border border-[#222222]">
                  {formatTimeAgo(item.viewedAt)}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#e0e0e0] truncate group-hover:text-[#d4af37] transition-colors">
                  {property.title}
                </h4>
                <p className="text-[11px] text-[#777777] truncate">
                  {property.city}, {property.state}
                </p>
                <div className="flex items-center justify-between mt-1.5 pt-1 border-t border-[#1e1e1e]">
                  <span className="text-xs font-extrabold text-[#d4af37]">
                    ₦{property.price.toLocaleString()}
                    {property.listingType === 'rent' ? '/mo' : ''}
                  </span>
                  <span className="text-[10px] text-[#888888]">
                    {property.bedrooms}bd • {property.bathrooms}ba
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
