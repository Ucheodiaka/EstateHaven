import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { PropertyCard } from './components/PropertyCard';
import { PropertyMap } from './components/PropertyMap';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { PropertyUploaderModal } from './components/PropertyUploaderModal';
import { AdvancedFilterModal } from './components/AdvancedFilterModal';
import { MessagingModal } from './components/MessagingModal';
import { ViewingCalendarModal } from './components/ViewingCalendarModal';
import { SavedSearchesModal } from './components/SavedSearchesModal';
import { UserProfileModal } from './components/UserProfileModal';
import { Toast } from './components/Toast';
import { Building2, Plus, Sparkles, MapPin, Grid, Columns } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const {
    t,
    filteredProperties,
    viewMode,
    setActiveModal,
    resetFilters
  } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#e0e0e0] transition-colors">
      
      {/* Toast Feedback */}
      <Toast />

      {/* Main Header */}
      <Header />

      {/* Filter Bar */}
      <FilterBar />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Grid View */}
        {viewMode === 'grid' && (
          <div>
            {filteredProperties.length === 0 ? (
              <div className="py-20 text-center bg-[#0d0d0d] rounded-3xl border border-[#1a1a1a] shadow-2xl p-8 max-w-lg mx-auto">
                <Building2 className="w-12 h-12 text-[#d4af37]/60 mx-auto mb-3" />
                <h3 className="text-xl font-serif text-[#e0e0e0]">
                  No Matching Properties Found
                </h3>
                <p className="text-xs text-[#888888] mt-2">
                  Try adjusting your search query, price range, or amenity filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 px-5 py-2.5 bg-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg hover:bg-[#c5a028] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Map View */}
        {viewMode === 'map' && (
          <div className="space-y-4">
            <PropertyMap height="h-[calc(100vh-210px)]" />
          </div>
        )}

        {/* Split View (Zillow Style: List + Map side by side) */}
        {viewMode === 'split' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-210px)]">
            <div className="lg:col-span-6 overflow-y-auto pr-1 space-y-4 max-h-full">
              {filteredProperties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
            <div className="lg:col-span-6 h-full">
              <PropertyMap height="h-full" />
            </div>
          </div>
        )}

      </main>

      {/* Floating Add Property Button for Mobile */}
      <button
        onClick={() => setActiveModal('post_property')}
        className="md:hidden fixed bottom-6 left-6 z-40 p-3.5 bg-[#d4af37] text-black rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-transform font-bold"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#1a1a1a] bg-[#080808] py-8 px-4 sm:px-6 lg:px-8 text-xs text-[#888888] transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-[#d4af37] text-black flex items-center justify-center text-xs font-bold font-serif">
              E
            </div>
            <span className="font-serif text-sm font-bold text-[#e0e0e0] tracking-tight">EstateHaven</span>
            <span className="text-[#666]">— Luxury Real Estate & Property Marketplace</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[#a0a0a0]">
            <button onClick={() => setActiveModal('post_property')} className="hover:text-[#d4af37] transition-colors">List a Property</button>
            <button onClick={() => setActiveModal('saved_searches')} className="hover:text-[#d4af37] transition-colors">Property Alerts</button>
            <button onClick={() => setActiveModal('calendar')} className="hover:text-[#d4af37] transition-colors">Schedule Viewing</button>
            <button onClick={() => setActiveModal('messages')} className="hover:text-[#d4af37] transition-colors">Agent Messaging</button>
          </div>

          <p className="text-[#666]">© {new Date().getFullYear()} EstateHaven. Sophisticated Living.</p>
        </div>
      </footer>

      {/* All Active Modals */}
      <PropertyDetailModal />
      <PropertyUploaderModal />
      <AdvancedFilterModal />
      <MessagingModal />
      <ViewingCalendarModal />
      <SavedSearchesModal />
      <UserProfileModal />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
