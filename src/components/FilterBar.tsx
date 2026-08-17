import React from 'react';
import { useApp } from '../context/AppContext';
import { PropertyType, ListingType } from '../types';
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  BookmarkPlus,
  Building,
  Home,
  MapPin,
  DollarSign
} from 'lucide-react';

export const FilterBar: React.FC = () => {
  const {
    t,
    searchCriteria,
    setSearchCriteria,
    resetFilters,
    filteredProperties,
    saveSearch,
    setActiveModal
  } = useApp();

  const propertyTypesList: { id: PropertyType; label: string }[] = [
    { id: 'apartment', label: 'Apartment' },
    { id: 'house', label: 'House' },
    { id: 'villa', label: 'Villa' },
    { id: 'condo', label: 'Condo' },
    { id: 'studio', label: 'Studio' },
    { id: 'commercial', label: 'Commercial' }
  ];

  const popularCities = ['All Cities', 'Miami', 'Miami Beach', 'New York', 'Los Angeles', 'Austin', 'Chicago'];

  const handleListingTypeChange = (type: 'all' | 'rent' | 'sale') => {
    setSearchCriteria(prev => ({ ...prev, listingType: type }));
  };

  const handlePropertyTypeToggle = (type: PropertyType) => {
    setSearchCriteria(prev => {
      const exists = prev.propertyTypes.includes(type);
      const next = exists
        ? prev.propertyTypes.filter(t => t !== type)
        : [...prev.propertyTypes, type];
      return { ...prev, propertyTypes: next };
    });
  };

  return (
    <div className="bg-[#080808] border-b border-[#1f1f1f] py-4 px-4 sm:px-6 lg:px-8 shadow-md transition-colors">
      <div className="max-w-7xl mx-auto space-y-3.5">
        
        {/* Top Row: Main Search Input & Rent/Sale Pills */}
        <div className="flex flex-col md:flex-row items-center gap-3">
          
          {/* Rent / Buy Segmented Toggle */}
          <div className="flex p-1 bg-[#121212] rounded-xl shrink-0 w-full md:w-auto border border-[#222222]">
            <button
              onClick={() => handleListingTypeChange('all')}
              className={`flex-1 md:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                searchCriteria.listingType === 'all'
                  ? 'bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/30 shadow-sm'
                  : 'text-[#888888] hover:text-[#e0e0e0]'
              }`}
            >
              {t.filterAll}
            </button>
            <button
              onClick={() => handleListingTypeChange('rent')}
              className={`flex-1 md:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                searchCriteria.listingType === 'rent'
                  ? 'bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/30 shadow-sm'
                  : 'text-[#888888] hover:text-[#e0e0e0]'
              }`}
            >
              {t.forRent}
            </button>
            <button
              onClick={() => handleListingTypeChange('sale')}
              className={`flex-1 md:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                searchCriteria.listingType === 'sale'
                  ? 'bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/30 shadow-sm'
                  : 'text-[#888888] hover:text-[#e0e0e0]'
              }`}
            >
              {t.forSale}
            </button>
          </div>

          {/* Search Input Box */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchCriteria.searchQuery}
              onChange={e => setSearchCriteria(prev => ({ ...prev, searchQuery: e.target.value }))}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 bg-[#0f0f0f] border border-[#222222] rounded-xl text-xs font-medium text-[#e0e0e0] placeholder-[#666666] focus:outline-none focus:border-[#d4af37]/50 focus:ring-1 focus:ring-[#d4af37]/30 transition-all"
            />
          </div>

          {/* Quick City Dropdown */}
          <div className="shrink-0 w-full md:w-44">
            <select
              value={searchCriteria.city || 'All Cities'}
              onChange={e => setSearchCriteria(prev => ({ ...prev, city: e.target.value === 'All Cities' ? '' : e.target.value }))}
              className="w-full py-2.5 px-3 bg-[#0f0f0f] border border-[#222222] rounded-xl text-xs font-semibold text-[#e0e0e0] focus:outline-none focus:border-[#d4af37]/50"
            >
              {popularCities.map(c => (
                <option key={c} value={c} className="bg-[#0e0e0e] text-[#e0e0e0]">{c}</option>
              ))}
            </select>
          </div>

          {/* All Filters Button */}
          <button
            onClick={() => setActiveModal('advanced_filters')}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#121212] hover:bg-[#1a1a1a] text-[#e0e0e0] border border-[#222222] hover:border-[#d4af37]/40 text-xs font-bold rounded-xl transition-all shrink-0 w-full md:w-auto"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#d4af37]" />
            <span>{t.moreFilters}</span>
            {searchCriteria.amenities.length > 0 && (
              <span className="w-5 h-5 bg-[#d4af37] text-black rounded-full text-[10px] font-bold flex items-center justify-center ml-1">
                {searchCriteria.amenities.length}
              </span>
            )}
          </button>

        </div>

        {/* Bottom Row: Bedrooms & Property Type Quick Tags & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#181818]">
          
          <div className="flex flex-wrap items-center gap-2">
            
            {/* Bedrooms selector */}
            <span className="text-[11px] font-bold text-[#666666] uppercase tracking-wider mr-1">
              {t.bedrooms}:
            </span>
            {[0, 1, 2, 3, 4].map(num => (
              <button
                key={num}
                onClick={() => setSearchCriteria(prev => ({ ...prev, minBeds: num }))}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  searchCriteria.minBeds === num
                    ? 'bg-[#d4af37] text-black shadow-sm'
                    : 'bg-[#121212] text-[#888888] hover:bg-[#1a1a1a] hover:text-[#e0e0e0] border border-[#1f1f1f]'
                }`}
              >
                {num === 0 ? 'Any' : `${num}+`}
              </button>
            ))}

            <div className="h-4 w-px bg-[#222222] mx-1 hidden sm:block" />

            {/* Property Types */}
            <span className="text-[11px] font-bold text-[#666666] uppercase tracking-wider mr-1 hidden sm:inline">
              Types:
            </span>
            {propertyTypesList.map(pt => {
              const selected = searchCriteria.propertyTypes.includes(pt.id);
              return (
                <button
                  key={pt.id}
                  onClick={() => handlePropertyTypeToggle(pt.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                    selected
                      ? 'bg-[#1a1810] text-[#d4af37] border border-[#d4af37]/40 shadow-sm'
                      : 'bg-[#121212] text-[#888888] hover:bg-[#1a1a1a] hover:text-[#e0e0e0] border border-[#1f1f1f]'
                  }`}
                >
                  {pt.label}
                </button>
              );
            })}
          </div>

          {/* Results Counter & Quick Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-bold text-[#a0a0a0] bg-[#121212] border border-[#1f1f1f] px-3 py-1 rounded-lg">
              {filteredProperties.length} {t.resultsFound}
            </span>

            <button
              onClick={() => saveSearch(`Search (${filteredProperties.length} matches)`)}
              title={t.createSavedSearch}
              className="flex items-center gap-1.5 text-xs font-bold text-[#d4af37] bg-[#1a1810] border border-[#d4af37]/30 px-3 py-1.5 rounded-lg hover:bg-[#252010] transition-colors"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.createSavedSearch}</span>
            </button>

            <button
              onClick={resetFilters}
              title={t.clearFilters}
              className="p-1.5 text-[#666666] hover:text-[#e0e0e0] hover:bg-[#151515] rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
