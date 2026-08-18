import React, { useState } from 'react';
import { Property } from '../types';
import { useApp } from '../context/AppContext';
import {
  Heart,
  Bed,
  Bath,
  Maximize2,
  MapPin,
  Calendar,
  MessageSquare,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Eye,
  Camera
} from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const {
    t,
    favorites,
    toggleFavorite,
    openPropertyDetail,
    startNewConversation,
    setActiveModal
  } = useApp();

  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const isFav = favorites.includes(property.id);

  const formatPrice = (price: number, type: 'rent' | 'sale') => {
    if (type === 'rent') {
      return `₦${price.toLocaleString()}${t.perMonth}`;
    }
    return `₦${price.toLocaleString()}`;
  };

  const handleNextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (property.images.length > 0) {
      setCurrentImgIndex((currentImgIndex + 1) % property.images.length);
    }
  };

  const handlePrevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (property.images.length > 0) {
      setCurrentImgIndex((currentImgIndex - 1 + property.images.length) % property.images.length);
    }
  };

  const currentImage = property.images[currentImgIndex] || {
    url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    angleName: 'Exterior View'
  };

  return (
    <div
      onClick={() => openPropertyDetail(property)}
      className="group bg-[#0d0d0d] rounded-3xl overflow-hidden border border-[#1a1a1a] hover:border-[#d4af37]/40 shadow-xl transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1"
    >
      
      {/* Photo Carousel Header */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#050505] group">
        <img
          src={currentImage.url}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40" />

        {/* Listing Type Tag (Rent vs Sale) */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md ${
              property.listingType === 'rent' ? 'bg-[#d4af37] text-black' : 'bg-amber-600 text-white'
            }`}
          >
            {property.listingType === 'rent' ? t.forRent : t.forSale}
          </span>
          <span className="bg-[#080808]/90 backdrop-blur-md text-[#e0e0e0] text-[10px] font-semibold px-2.5 py-1 rounded-full border border-[#222222] capitalize">
            {property.propertyType}
          </span>
        </div>

        {/* Favorite Heart Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(property.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-transform active:scale-90 ${
            isFav
              ? 'bg-[#d4af37] text-black shadow-lg'
              : 'bg-[#080808]/60 text-[#e0e0e0] hover:bg-[#080808]/90'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
        </button>

        {/* Multi-Angle Counter Badge Tag */}
        <div className="absolute bottom-3 left-3 bg-[#080808]/90 backdrop-blur-md text-[#e0e0e0] px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1.5 border border-[#222222]">
          <Camera className="w-3 h-3 text-[#d4af37]" />
          <span>{currentImage.angleName}</span>
          <span className="text-[#888888] font-normal">
            ({currentImgIndex + 1}/{property.images.length})
          </span>
        </div>

        {/* Photo Navigation Arrows */}
        {property.images.length > 1 && (
          <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handlePrevImg}
              className="p-1.5 rounded-full bg-[#080808]/80 text-white hover:bg-[#080808] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextImg}
              className="p-1.5 rounded-full bg-[#080808]/80 text-white hover:bg-[#080808] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Image Dots Indicator */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 right-3 flex gap-1">
            {property.images.map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentImgIndex ? 'bg-[#d4af37] w-3' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Information Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div>
          {/* Price & Address */}
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-xl font-serif font-bold text-[#d4af37] tracking-tight">
              {formatPrice(property.price, property.listingType)}
            </h3>
            <span className="text-[11px] font-semibold text-[#888888] flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {property.viewsCount} views
            </span>
          </div>

          <h4 className="text-sm font-serif font-bold text-[#e0e0e0] mt-1 line-clamp-1 group-hover:text-[#d4af37] transition-colors">
            {property.title}
          </h4>

          <div className="flex items-center gap-1 text-[#a0a0a0] text-xs mt-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#d4af37]" />
            <span className="truncate">{property.address}, {property.city}</span>
          </div>
        </div>

        {/* Specs Bar (Beds, Baths, Sqft) */}
        <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-[#121212] rounded-2xl border border-[#1f1f1f] text-xs font-bold text-[#a0a0a0] text-center">
          <div className="flex items-center justify-center gap-1.5">
            <Bed className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
            <span>{property.bedrooms} {t.beds}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 border-x border-[#1f1f1f]">
            <Bath className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
            <span>{property.bathrooms} {t.baths}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
            <span>{property.sqft.toLocaleString()} {t.sqft}</span>
          </div>
        </div>

        {/* Agent Info & Quick Contact */}
        <div className="flex items-center justify-between pt-2 border-t border-[#181818]">
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative shrink-0">
              <img
                src={property.agent.avatar}
                alt={property.agent.name}
                className="w-8 h-8 rounded-full object-cover ring-1 ring-[#d4af37]/40"
              />
              {(property.agent.verifiedBadge || property.agent.verified) && (
                <span
                  title={property.agent.badgeNumber ? `Verified Agent (${property.agent.badgeNumber})` : "Certified Verified Agent"}
                  className="absolute -bottom-1 -right-1 p-0.5 bg-[#0a0a0a] rounded-full border border-[#d4af37]/50 shadow-md"
                >
                  <ShieldCheck className="w-3 h-3 text-[#d4af37] fill-[#d4af37]/20" />
                </span>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-[#e0e0e0] truncate">
                  {property.agent.name}
                </span>
                {(property.agent.verifiedBadge || property.agent.verified) && (
                  <span
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#d4af37] text-[9px] font-bold shrink-0 tracking-wider shadow-sm"
                    title={`Regulatory Certified: ${property.agent.badgeNumber || 'LASRERA Licensed'}`}
                  >
                    <ShieldCheck className="w-2.5 h-2.5 shrink-0 fill-current" />
                    <span>VERIFIED</span>
                  </span>
                )}
              </div>
              <span className="text-[10px] text-[#888888] capitalize block truncate">
                {property.agent.role} {property.agent.agencyName ? `• ${property.agent.agencyName}` : ''}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={(e) => {
                e.stopPropagation();
                startNewConversation(property, "Hi! I am interested in scheduling a viewing for this property.");
                setActiveModal('messages');
              }}
              title={t.contactAgent}
              className="p-2 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] text-[#e0e0e0] border border-[#222222] transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                openPropertyDetail(property);
              }}
              className="flex items-center gap-1 px-3 py-2 bg-[#d4af37] hover:bg-[#c5a028] text-black text-xs font-bold rounded-xl shadow-md transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Tour</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
