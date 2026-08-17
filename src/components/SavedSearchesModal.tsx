import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Bookmark,
  Bell,
  Mail,
  Trash2,
  Zap,
  SlidersHorizontal,
  Plus
} from 'lucide-react';

export const SavedSearchesModal: React.FC = () => {
  const {
    t,
    activeModal,
    setActiveModal,
    savedSearches,
    deleteSavedSearch,
    toggleSearchAlerts,
    simulateNewPropertyAlert,
    saveSearch,
    searchCriteria
  } = useApp();

  if (activeModal !== 'saved_searches') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0d0d0d] rounded-3xl shadow-2xl border border-[#1a1a1a] w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden text-[#e0e0e0]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#1f1f1f] flex items-center justify-between shrink-0 bg-[#080808]">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#1a1810] text-[#d4af37] border border-[#d4af37]/30 rounded-xl">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-[#e0e0e0]">
                {t.savedSearchTitle}
              </h3>
              <p className="text-xs text-[#888888]">Instant push and email notifications for matching properties</p>
            </div>
          </div>
          <button
            onClick={() => setActiveModal('none')}
            className="p-2 rounded-xl text-[#666666] hover:text-white hover:bg-[#151515]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="p-6 overflow-y-auto space-y-4">
          
          <div className="p-4 bg-[#121212] rounded-2xl border border-[#1f1f1f] flex items-center justify-between">
            <div>
              <h4 className="text-xs font-serif font-bold text-[#e0e0e0]">Save Current Active Search Filters</h4>
              <p className="text-[11px] text-[#888888]">Query: "{searchCriteria.searchQuery || 'All Cities'}" • Type: {searchCriteria.listingType}</p>
            </div>
            <button
              onClick={() => saveSearch(`Search for ${searchCriteria.searchQuery || 'Prime Listings'}`)}
              className="px-3 py-1.5 bg-[#d4af37] text-black text-xs font-bold rounded-xl flex items-center gap-1 shadow hover:bg-[#c5a028]"
            >
              <Plus className="w-3.5 h-3.5" /> Save Search
            </button>
          </div>

          {savedSearches.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#666666]">
              No saved searches created yet.
            </div>
          ) : (
            savedSearches.map(search => (
              <div
                key={search.id}
                className="p-5 bg-[#121212] rounded-2xl border border-[#1f1f1f] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-serif font-bold text-[#e0e0e0]">
                    {search.name}
                  </h4>
                  <button
                    onClick={() => deleteSavedSearch(search.id)}
                    className="p-1 text-[#666666] hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-xs text-[#888888] space-y-1">
                  <p>Min Beds: {search.criteria.minBeds || 'Any'} • Min Baths: {search.criteria.minBaths || 'Any'}</p>
                  {search.criteria.amenities.length > 0 && (
                    <p className="text-[#d4af37] font-medium">
                      Amenities: {search.criteria.amenities.join(', ')}
                    </p>
                  )}
                </div>

                {/* Alert Controls */}
                <div className="pt-3 border-t border-[#1a1a1a] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-4 text-xs font-bold text-[#e0e0e0]">
                    
                    {/* Email Alert Toggle */}
                    <button
                      onClick={() => toggleSearchAlerts(search.id, 'email')}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border transition-all ${
                        search.emailAlerts
                          ? 'bg-[#1a1810] border-[#d4af37]/50 text-[#d4af37]'
                          : 'bg-[#0a0a0a] border-[#222222] text-[#666666]'
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{t.emailAlerts}</span>
                    </button>

                    {/* Push Alert Toggle */}
                    <button
                      onClick={() => toggleSearchAlerts(search.id, 'push')}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border transition-all ${
                        search.pushAlerts
                          ? 'bg-[#1a1810] border-[#d4af37]/50 text-[#d4af37]'
                          : 'bg-[#0a0a0a] border-[#222222] text-[#666666]'
                      }`}
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>{t.pushAlerts}</span>
                    </button>
                  </div>

                  <button
                    onClick={() => simulateNewPropertyAlert(search.id)}
                    className="px-3 py-1.5 bg-[#1a1a1a] border border-[#333333] hover:border-[#d4af37] text-[#e0e0e0] text-xs font-bold rounded-xl flex items-center gap-1"
                  >
                    <Zap className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>{t.simulateAlert}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
