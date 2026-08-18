import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Property, PropertyType, ListingType } from '../types';
import { PropertyCard } from './PropertyCard';
import {
  Building2,
  Search,
  MapPin,
  ShieldCheck,
  Camera,
  Calendar,
  MessageSquare,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
  Home,
  Compass,
  Star,
  Users,
  Award,
  ChevronRight,
  TrendingUp,
  FileCheck,
  Layers,
  Map,
  BadgePercent
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const {
    properties,
    setSearchCriteria,
    navigateTo,
    openPropertyDetail,
    setActiveModal,
    t
  } = useApp();

  const [heroListingType, setHeroListingType] = useState<ListingType | 'all'>('all');
  const [heroCity, setHeroCity] = useState<string>('');
  const [heroPropertyType, setHeroPropertyType] = useState<string>('all');
  const [heroMaxPrice, setHeroMaxPrice] = useState<number>(500000000);

  // Approved properties only for public landing display
  const liveProperties = properties.filter(p => p.approvalStatus !== 'rejected' && p.approvalStatus !== 'pending_review');
  const featuredProperties = liveProperties.filter(p => p.featured).slice(0, 6).length > 0
    ? liveProperties.filter(p => p.featured).slice(0, 6)
    : liveProperties.slice(0, 6);

  const neighborhoods = [
    {
      name: 'Ikoyi',
      state: 'Lagos',
      count: liveProperties.filter(p => p.address.toLowerCase().includes('ikoyi') || p.city.toLowerCase().includes('ikoyi')).length || 14,
      avgPrice: '₦180M',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
      tag: 'Ultra Luxury & Diplomatic'
    },
    {
      name: 'Lekki Phase 1',
      state: 'Lagos',
      count: liveProperties.filter(p => p.address.toLowerCase().includes('lekki') || p.city.toLowerCase().includes('lekki')).length || 28,
      avgPrice: '₦95M',
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80',
      tag: 'Waterfront & High ROI'
    },
    {
      name: 'Victoria Island',
      state: 'Lagos',
      count: liveProperties.filter(p => p.address.toLowerCase().includes('victoria') || p.address.toLowerCase().includes('vi')).length || 19,
      avgPrice: '₦140M',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
      tag: 'Commercial & Highrise'
    },
    {
      name: 'Eko Atlantic City',
      state: 'Lagos',
      count: liveProperties.filter(p => p.address.toLowerCase().includes('eko atlantic')).length || 9,
      avgPrice: '₦240M',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
      tag: 'Coastal Metropolis'
    },
    {
      name: 'Maitama',
      state: 'Abuja (FCT)',
      count: liveProperties.filter(p => p.address.toLowerCase().includes('maitama') || p.city.toLowerCase().includes('abuja')).length || 11,
      avgPrice: '₦320M',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
      tag: 'Prime Embassies & Mansions'
    },
    {
      name: 'Banana Island',
      state: 'Lagos',
      count: 7,
      avgPrice: '₦650M',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
      tag: 'Billionaire’s Enclave'
    }
  ];

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchCriteria(prev => ({
      ...prev,
      searchQuery: heroCity,
      listingType: heroListingType,
      propertyTypes: heroPropertyType !== 'all' ? [heroPropertyType as PropertyType] : [],
      maxPrice: heroMaxPrice
    }));
    navigateTo('explore');
  };

  const handleNeighborhoodClick = (neighborhoodName: string) => {
    setSearchCriteria(prev => ({
      ...prev,
      searchQuery: neighborhoodName,
      listingType: 'all'
    }));
    navigateTo('explore');
  };

  return (
    <div className="w-full bg-[#050505] text-[#e0e0e0] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center justify-center pt-10 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0e0e0e] via-[#080808] to-[#050505] border-b border-[#1a1a1a]">
        
        {/* Background Ambient Glow & Grid Lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#d4af37]/20 blur-[130px] rounded-full" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        <div className="relative max-w-5xl w-full mx-auto text-center space-y-8 z-10">
          
          {/* Trust Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161616] border border-[#d4af37]/40 shadow-xl shadow-[#d4af37]/5">
            <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
            <span className="text-xs font-semibold tracking-wide text-[#e0e0e0]">
              Nigeria’s Premier Verified Title Real Estate Hub
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
          </div>

          {/* Main Display Headline */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#f5f5f5] tracking-tight leading-[1.15]">
              Experience Extraordinary Living, <br />
              <span className="bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa8c2c] bg-clip-text text-transparent">
                Fully Certified & Verified
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#999999] max-w-2xl mx-auto font-light leading-relaxed">
              Explore exquisite residential estates, duplexes, waterfront villas, and prime penthouses across Lagos, Abuja, and prime global cities — with verified Certificate of Occupancy (C of O), survey plans, and multi-angle room tours.
            </p>
          </div>

          {/* Search Box Card */}
          <div className="bg-[#111111]/95 backdrop-blur-xl p-4 sm:p-6 rounded-3xl border border-[#242424] shadow-2xl max-w-4xl mx-auto text-left">
            
            {/* Listing Type Tabs */}
            <div className="flex items-center gap-2 pb-4 mb-4 border-b border-[#202020]">
              <button
                type="button"
                onClick={() => setHeroListingType('all')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  heroListingType === 'all'
                    ? 'bg-[#d4af37] text-black shadow-md'
                    : 'text-[#888888] hover:text-[#e0e0e0] bg-[#1a1a1a]'
                }`}
              >
                All Listings
              </button>
              <button
                type="button"
                onClick={() => setHeroListingType('sale')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  heroListingType === 'sale'
                    ? 'bg-[#d4af37] text-black shadow-md'
                    : 'text-[#888888] hover:text-[#e0e0e0] bg-[#1a1a1a]'
                }`}
              >
                For Sale (Acquisitions)
              </button>
              <button
                type="button"
                onClick={() => setHeroListingType('rent')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  heroListingType === 'rent'
                    ? 'bg-[#d4af37] text-black shadow-md'
                    : 'text-[#888888] hover:text-[#e0e0e0] bg-[#1a1a1a]'
                }`}
              >
                For Rent & Lease
              </button>
            </div>

            {/* Main Form Fields */}
            <form onSubmit={handleHeroSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              
              {/* Location Input */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-[#888888] uppercase tracking-wider flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#d4af37]" /> Location / Area
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ikoyi, Lekki, Abuja..."
                  value={heroCity}
                  onChange={e => setHeroCity(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0a0a0a] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] placeholder-[#555] focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              {/* Property Type Dropdown */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-[#888888] uppercase tracking-wider flex items-center gap-1">
                  <Home className="w-3 h-3 text-[#d4af37]" /> Property Type
                </label>
                <select
                  value={heroPropertyType}
                  onChange={e => setHeroPropertyType(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0a0a0a] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:outline-none focus:border-[#d4af37]"
                >
                  <option value="all">All Property Styles</option>
                  <option value="apartment">Luxury Apartment / Penthouse</option>
                  <option value="villa">Waterfront Villa / Mansion</option>
                  <option value="house">Detached House</option>
                  <option value="townhouse">Executive Terrace Duplex</option>
                  <option value="condo">Highrise Condo</option>
                  <option value="commercial">Commercial Space</option>
                </select>
              </div>

              {/* Price Cap in Naira */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-[#888888] uppercase tracking-wider flex items-center gap-1">
                  <BadgePercent className="w-3 h-3 text-[#d4af37]" /> Max Budget (₦)
                </label>
                <select
                  value={heroMaxPrice}
                  onChange={e => setHeroMaxPrice(Number(e.target.value))}
                  className="w-full px-3 py-2.5 bg-[#0a0a0a] border border-[#262626] rounded-xl text-xs text-[#e0e0e0] focus:outline-none focus:border-[#d4af37]"
                >
                  <option value={10000000}>Up to ₦10,000,000</option>
                  <option value={30000000}>Up to ₦30,000,000</option>
                  <option value={80000000}>Up to ₦80,000,000</option>
                  <option value={150000000}>Up to ₦150,000,000</option>
                  <option value={300000000}>Up to ₦300,000,000</option>
                  <option value={600000000}>Up to ₦600,000,000</option>
                  <option value={1500000000}>Up to ₦1.5 Billion+</option>
                </select>
              </div>

              {/* Submit Search Button */}
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-gradient-to-r from-[#d4af37] to-[#b39129] hover:from-[#e2bc40] hover:to-[#c4a132] text-black font-bold text-xs rounded-xl shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Properties</span>
                </button>
              </div>

            </form>

            {/* Quick Filter Tags */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-[#1c1c1c] text-xs text-[#777]">
              <span className="text-[11px] font-semibold text-[#888]">Popular Searches:</span>
              {['Ikoyi 4-Bed Penthouse', 'Lekki Phase 1 Waterfront', 'Eko Atlantic Duplex', 'Maitama Mansion', 'Victoria Island Highrise'].map(tag => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setHeroCity(tag.split(' ')[0]);
                    setSearchCriteria(prev => ({ ...prev, searchQuery: tag.split(' ')[0] }));
                    navigateTo('explore');
                  }}
                  className="px-2.5 py-1 bg-[#181818] hover:bg-[#222] text-[#bbb] hover:text-[#d4af37] rounded-lg text-[11px] transition-colors border border-[#242424]"
                >
                  {tag}
                </button>
              ))}
            </div>

          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 text-left">
            <div className="p-4 bg-[#0d0d0d]/80 rounded-2xl border border-[#1a1a1a] flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-serif font-bold text-[#f0f0f0] block leading-none">₦145B+</span>
                <span className="text-[11px] text-[#777] mt-0.5 block">Portfolio Transacted</span>
              </div>
            </div>

            <div className="p-4 bg-[#0d0d0d]/80 rounded-2xl border border-[#1a1a1a] flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-serif font-bold text-[#f0f0f0] block leading-none">100%</span>
                <span className="text-[11px] text-[#777] mt-0.5 block">Title Deed Verification</span>
              </div>
            </div>

            <div className="p-4 bg-[#0d0d0d]/80 rounded-2xl border border-[#1a1a1a] flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-serif font-bold text-[#f0f0f0] block leading-none">Multi-Angle</span>
                <span className="text-[11px] text-[#777] mt-0.5 block">Room & 360° Audits</span>
              </div>
            </div>

            <div className="p-4 bg-[#0d0d0d]/80 rounded-2xl border border-[#1a1a1a] flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-serif font-bold text-[#f0f0f0] block leading-none">4.9 / 5</span>
                <span className="text-[11px] text-[#777] mt-0.5 block">Client Trust Rating</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. FEATURED LUXURY PROPERTIES CAROUSEL / GRID */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d4af37]">
              <Sparkles className="w-3.5 h-3.5" /> Curated Prime Portfolios
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#f0f0f0] mt-1">
              Featured Verified Estates
            </h2>
            <p className="text-xs text-[#888] mt-1 max-w-xl">
              Hand-inspected luxury villas, penthouses, and residences with verified land titles ready for immediate occupancy or acquisition.
            </p>
          </div>

          <button
            onClick={() => navigateTo('explore')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#161616] hover:bg-[#202020] text-[#d4af37] font-semibold text-xs rounded-xl border border-[#d4af37]/30 transition-colors self-start md:self-auto"
          >
            <span>View All Marketplace Properties</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProperties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* 3. BROWSE BY PRIME NEIGHBORHOODS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#090909] border-y border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#141414] border border-[#282828] rounded-full text-[11px] font-semibold text-[#d4af37]">
              <Compass className="w-3.5 h-3.5" /> Prime Geographic Hubs
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#f5f5f5]">
              Explore Exclusive Locations
            </h2>
            <p className="text-xs text-[#888]">
              Discover high-appreciation residential pockets and diplomatic quarters with top-tier infrastructure and security.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {neighborhoods.map((n, i) => (
              <div
                key={n.name}
                onClick={() => handleNeighborhoodClick(n.name)}
                className="group relative h-72 rounded-3xl overflow-hidden border border-[#222222] cursor-pointer hover:border-[#d4af37]/50 transition-all duration-300 shadow-xl"
              >
                {/* Image */}
                <img
                  src={n.image}
                  alt={n.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/50 to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-black/70 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-[#d4af37] border border-[#d4af37]/30">
                    {n.tag}
                  </span>
                </div>

                {/* Content at bottom */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white group-hover:text-[#d4af37] transition-colors">
                      {n.name}
                    </h3>
                    <p className="text-xs text-[#aaa]">{n.state} • {n.count} Active Properties</p>
                    <span className="text-[11px] text-[#d4af37] font-semibold mt-1 block">
                      Avg. Price: {n.avgPrice}
                    </span>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#d4af37] text-black flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY ESTATEHAVEN - INTEGRITY & VERIFICATION PROTOCOL */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#141414] border border-[#282828] rounded-full text-[11px] font-semibold text-[#d4af37]">
            <ShieldCheck className="w-3.5 h-3.5" /> Uncompromising Standards
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#f5f5f5]">
            The EstateHaven Verification Guarantee
          </h2>
          <p className="text-xs text-[#888]">
            We eliminate fraudulent real estate practices through multi-layer document audits, certified realtors, and scheduled property inspections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 bg-[#0e0e0e] rounded-3xl border border-[#1f1f1f] hover:border-[#d4af37]/30 transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-serif font-bold text-[#f0f0f0]">
              Title Deed Audit
            </h3>
            <p className="text-xs text-[#888] leading-relaxed">
              Every property includes attached Certificate of Occupancy (C of O), Governor’s Consent, and cadastral survey plans scrutinized by certified administrative compliance officers.
            </p>
          </div>

          <div className="p-6 bg-[#0e0e0e] rounded-3xl border border-[#1f1f1f] hover:border-[#d4af37]/30 transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
              <Camera className="w-6 h-6" />
            </div>
            <h3 className="text-base font-serif font-bold text-[#f0f0f0]">
              Multi-Angle Room Audits
            </h3>
            <p className="text-xs text-[#888] leading-relaxed">
              No misleading wide-angle tricks. Listings are required to provide complete angle breakdowns — living spaces, chef kitchens, primary suites, ensuite baths, and floor plans.
            </p>
          </div>

          <div className="p-6 bg-[#0e0e0e] rounded-3xl border border-[#1f1f1f] hover:border-[#d4af37]/30 transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-base font-serif font-bold text-[#f0f0f0]">
              Instant Tour Booking
            </h3>
            <p className="text-xs text-[#888] leading-relaxed">
              Book in-person private inspections or interactive HD virtual video walkthroughs with real-time agent confirmation and Google Calendar sync.
            </p>
          </div>

          <div className="p-6 bg-[#0e0e0e] rounded-3xl border border-[#1f1f1f] hover:border-[#d4af37]/30 transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-base font-serif font-bold text-[#f0f0f0]">
              Direct Agent Messaging
            </h3>
            <p className="text-xs text-[#888] leading-relaxed">
              Communicate in real time with licensed realtors, verified landlords, and property owners with direct quote negotiations and transparent inquiries.
            </p>
          </div>

        </div>
      </section>

      {/* 5. INTERACTIVE PORTAL CALL TO ACTION */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0b0b0b] to-[#040404] border-t border-[#1a1a1a]">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#181818] via-[#121212] to-[#0a0a0a] rounded-3xl border border-[#262626] p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#222222] rounded-full text-xs font-semibold text-[#d4af37]">
                <Building2 className="w-3.5 h-3.5" /> For Landlords, Agents & Developers
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#f5f5f5]">
                List Your Luxury Property with Complete Verification
              </h2>
              <p className="text-xs sm:text-base text-[#999999] font-light">
                Join our curated network of certified realtors. Upload your title documents, multi-angle room photography, and leverage our AI description generator to reach qualified buyers and tenants.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setActiveModal('post_property')}
                  className="px-6 py-3 bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold text-xs rounded-xl shadow-xl flex items-center gap-2 transition-all"
                >
                  <Building2 className="w-4 h-4" />
                  <span>List a Property Now</span>
                </button>
                
                <button
                  onClick={() => navigateTo('user_dashboard', 'overview')}
                  className="px-6 py-3 bg-[#202020] hover:bg-[#2a2a2a] text-[#e0e0e0] font-semibold text-xs rounded-xl border border-[#333] transition-colors"
                >
                  Go to User Dashboard
                </button>

                <button
                  onClick={() => navigateTo('admin_panel', 'approvals')}
                  className="px-4 py-3 text-xs font-semibold text-[#d4af37] hover:underline"
                >
                  Admin Verification Hub →
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#0a0a0a] p-5 rounded-2xl border border-[#222] space-y-3">
              <span className="text-xs font-bold text-[#f0f0f0] block uppercase tracking-wider">
                Quick Platform Portals:
              </span>
              <button
                onClick={() => navigateTo('explore')}
                className="w-full p-2.5 bg-[#151515] hover:bg-[#1f1f1f] rounded-xl text-xs text-left font-semibold text-[#e0e0e0] flex items-center justify-between border border-[#262626] transition-colors"
              >
                <span>🌍 Property Marketplace (Map & Grid)</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#d4af37]" />
              </button>
              <button
                onClick={() => navigateTo('user_dashboard', 'saved')}
                className="w-full p-2.5 bg-[#151515] hover:bg-[#1f1f1f] rounded-xl text-xs text-left font-semibold text-[#e0e0e0] flex items-center justify-between border border-[#262626] transition-colors"
              >
                <span>💖 Saved Homes & Favorites</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#d4af37]" />
              </button>
              <button
                onClick={() => navigateTo('user_dashboard', 'bookings')}
                className="w-full p-2.5 bg-[#151515] hover:bg-[#1f1f1f] rounded-xl text-xs text-left font-semibold text-[#e0e0e0] flex items-center justify-between border border-[#262626] transition-colors"
              >
                <span>📅 Scheduled Viewing Calendar</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#d4af37]" />
              </button>
              <button
                onClick={() => navigateTo('admin_panel', 'analytics')}
                className="w-full p-2.5 bg-[#151515] hover:bg-[#1f1f1f] rounded-xl text-xs text-left font-semibold text-[#d4af37] flex items-center justify-between border border-[#d4af37]/30 transition-colors"
              >
                <span>🛡️ Executive Admin Dashboard</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#d4af37]" />
              </button>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
