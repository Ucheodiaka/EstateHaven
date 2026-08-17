import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Check,
  RotateCcw,
  SlidersHorizontal,
  Waves,
  Car,
  Wind,
  Dumbbell,
  Dog,
  Trees,
  Flame,
  Zap,
  Shield,
  Layers,
  ArrowUpFromLine,
  Sun,
  WashingMachine,
  Anchor
} from 'lucide-react';

export const AdvancedFilterModal: React.FC = () => {
  const {
    t,
    activeModal,
    setActiveModal,
    searchCriteria,
    setSearchCriteria,
    resetFilters,
    filteredProperties
  } = useApp();

  if (activeModal !== 'advanced_filters') return null;

  const amenitiesList = [
    { name: 'Pool', icon: Waves },
    { name: 'Garage/Parking', icon: Car },
    { name: 'Air Conditioning', icon: Wind },
    { name: 'Gym', icon: Dumbbell },
    { name: 'Pet Friendly', icon: Dog },
    { name: 'Balcony', icon: Trees },
    { name: 'Fireplace', icon: Flame },
    { name: 'Waterfront', icon: Anchor },
    { name: 'Garden', icon: Trees },
    { name: 'EV Charging', icon: Zap },
    { name: 'Security System', icon: Shield },
    { name: 'Storage', icon: Layers },
    { name: 'Elevator', icon: ArrowUpFromLine },
    { name: 'Solar Panels', icon: Sun },
    { name: 'In-unit Laundry', icon: WashingMachine }
  ];

  const handleAmenityToggle = (amenityName: string) => {
    setSearchCriteria(prev => {
      const exists = prev.amenities.includes(amenityName);
      const next = exists
        ? prev.amenities.filter(a => a !== amenityName)
        : [...prev.amenities, amenityName];
      return { ...prev, amenities: next };
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0d0d0d] rounded-3xl shadow-2xl border border-[#1a1a1a] w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden text-[#e0e0e0]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#1f1f1f] flex items-center justify-between shrink-0 bg-[#080808]">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#1a1810] text-[#d4af37] border border-[#d4af37]/30 rounded-xl">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-[#e0e0e0]">
                {t.moreFilters}
              </h3>
              <p className="text-xs text-[#888888]">
                Filter by specific property features, amenities, and dimensions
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

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Price Range */}
          <div>
            <label className="block text-xs font-bold text-[#d4af37] font-serif uppercase tracking-wider mb-2">
              {t.priceRange} ($)
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[11px] text-[#888888] font-semibold">{t.minPrice}</span>
                <input
                  type="number"
                  value={searchCriteria.minPrice || ''}
                  onChange={e => setSearchCriteria(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
                  placeholder="e.g. 1000"
                  className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-semibold text-[#e0e0e0] focus:border-[#d4af37]/50 focus:outline-none"
                />
              </div>
              <div>
                <span className="text-[11px] text-[#888888] font-semibold">{t.maxPrice}</span>
                <input
                  type="number"
                  value={searchCriteria.maxPrice >= 10000000 ? '' : searchCriteria.maxPrice}
                  onChange={e => setSearchCriteria(prev => ({ ...prev, maxPrice: e.target.value ? Number(e.target.value) : 10000000 }))}
                  placeholder="e.g. 10000"
                  className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-semibold text-[#e0e0e0] focus:border-[#d4af37]/50 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Bathrooms */}
          <div>
            <label className="block text-xs font-bold text-[#d4af37] font-serif uppercase tracking-wider mb-2">
              {t.bathrooms} (Minimum)
            </label>
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4].map(num => (
                <button
                  key={num}
                  onClick={() => setSearchCriteria(prev => ({ ...prev, minBaths: num }))}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    searchCriteria.minBaths === num
                      ? 'bg-[#d4af37] text-black shadow-md'
                      : 'bg-[#121212] text-[#888888] hover:bg-[#1a1a1a] hover:text-[#e0e0e0] border border-[#1f1f1f]'
                  }`}
                >
                  {num === 0 ? 'Any' : `${num}+`}
                </button>
              ))}
            </div>
          </div>

          {/* Minimum Square Feet */}
          <div>
            <label className="block text-xs font-bold text-[#d4af37] font-serif uppercase tracking-wider mb-2">
              Minimum Living Space (Sq Ft)
            </label>
            <input
              type="number"
              value={searchCriteria.minSqft || ''}
              onChange={e => setSearchCriteria(prev => ({ ...prev, minSqft: Number(e.target.value) }))}
              placeholder="e.g. 1200 sqft"
              className="w-full p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-semibold text-[#e0e0e0] focus:border-[#d4af37]/50 focus:outline-none"
            />
          </div>

          {/* Specific Amenities Filter Checkboxes */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-bold text-[#d4af37] font-serif uppercase tracking-wider">
                Property Amenities & Features
              </label>
              {searchCriteria.amenities.length > 0 && (
                <button
                  onClick={() => setSearchCriteria(prev => ({ ...prev, amenities: [] }))}
                  className="text-[11px] font-semibold text-[#d4af37] hover:underline"
                >
                  Clear Amenities ({searchCriteria.amenities.length})
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {amenitiesList.map(item => {
                const IconComponent = item.icon;
                const isChecked = searchCriteria.amenities.includes(item.name);
                return (
                  <button
                    key={item.name}
                    onClick={() => handleAmenityToggle(item.name)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                      isChecked
                        ? 'bg-[#1a1810] border-[#d4af37]/50 text-[#d4af37] shadow-sm'
                        : 'bg-[#121212] border-[#1f1f1f] text-[#a0a0a0] hover:border-[#333333]'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 shrink-0 ${isChecked ? 'text-[#d4af37]' : 'text-[#666666]'}`} />
                    <span className="flex-1 truncate">{item.name}</span>
                    {isChecked && <Check className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#1f1f1f] flex items-center justify-between bg-[#080808] shrink-0">
          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 text-xs font-bold text-[#888888] hover:text-[#e0e0e0]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.clearFilters}
          </button>

          <button
            onClick={() => setActiveModal('none')}
            className="px-6 py-2.5 bg-[#d4af37] hover:bg-[#c5a028] text-black text-xs font-bold rounded-xl shadow-lg transition-all"
          >
            Show {filteredProperties.length} Properties
          </button>
        </div>

      </div>
    </div>
  );
};
