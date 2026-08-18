import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Property, PropertyImage } from '../types';
import {
  X,
  Heart,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Calendar,
  Clock,
  Video,
  UserCheck,
  Phone,
  Mail,
  ShieldCheck,
  Sparkles,
  Camera,
  Layers,
  Calculator,
  MessageSquare,
  Waves,
  Car,
  Wind,
  Dumbbell,
  Dog,
  Trees,
  Flame,
  Zap,
  Shield,
  ArrowUpFromLine,
  Sun,
  WashingMachine,
  Anchor,
  CheckCircle2,
  Share2
} from 'lucide-react';

export const PropertyDetailModal: React.FC = () => {
  const {
    t,
    selectedProperty,
    closePropertyDetail,
    favorites,
    toggleFavorite,
    addBooking,
    currentUser,
    startNewConversation,
    setActiveModal,
    showToast,
    recordRecentView,
    recentViews,
    recentProperties,
    openPropertyDetail
  } = useApp();

  const [activeAngleIndex, setActiveAngleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'gallery' | 'virtual_tour' | 'calculator'>('overview');

  // Booking Form State
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('02:00 PM');
  const [tourType, setTourType] = useState<'in_person' | 'virtual_video'>('in_person');
  const [bookingNotes, setBookingNotes] = useState<string>('');
  const [bookingSubmitted, setBookingSubmitted] = useState<boolean>(false);

  // Mortgage Calculator State
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);

  if (!selectedProperty) return null;

  const isFav = favorites.includes(selectedProperty.id);

  const images = selectedProperty.images || [];
  const currentAngleImage = images[activeAngleIndex] || {
    url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    angleName: 'Main Exterior'
  };

  const amenityIconsMap: Record<string, any> = {
    'Pool': Waves,
    'Garage/Parking': Car,
    'Air Conditioning': Wind,
    'Gym': Dumbbell,
    'Pet Friendly': Dog,
    'Balcony': Trees,
    'Fireplace': Flame,
    'Waterfront': Anchor,
    'Garden': Trees,
    'EV Charging': Zap,
    'Security System': Shield,
    'Storage': Layers,
    'Elevator': ArrowUpFromLine,
    'Solar Panels': Sun,
    'In-unit Laundry': WashingMachine
  };

  const availableTimeSlots = [
    '09:00 AM',
    '10:30 AM',
    '01:00 PM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM'
  ];

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    recordRecentView(selectedProperty, 'booking');
    addBooking({
      propertyId: selectedProperty.id,
      propertyTitle: selectedProperty.title,
      propertyImage: selectedProperty.images[0]?.url || '',
      propertyAddress: `${selectedProperty.address}, ${selectedProperty.city}`,
      propertyPrice: selectedProperty.price,
      propertyListingType: selectedProperty.listingType,
      agentId: selectedProperty.agent.id,
      agentName: selectedProperty.agent.name,
      agentPhone: selectedProperty.agent.phone,
      agentEmail: selectedProperty.agent.email,
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      userPhone: currentUser.phone,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      tourType,
      notes: bookingNotes
    });
    setBookingSubmitted(true);
  };

  // Calculate Mortgage Payment
  const calculateMonthlyMortgage = () => {
    const price = selectedProperty.price;
    const downPayment = (price * downPaymentPercent) / 100;
    const principal = price - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTermYears * 12;

    const propertyTax = (price * 0.012) / 12;
    const homeInsurance = (price * 0.005) / 12;
    const hoaFees = 350;

    const monthlyPayment = monthlyRate === 0
      ? principal / numberOfPayments
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    return {
      principalAndInterest: Math.round(monthlyPayment),
      propertyTax: Math.round(propertyTax),
      homeInsurance: Math.round(homeInsurance),
      hoaFees,
      totalMonthly: Math.round(monthlyPayment + propertyTax + homeInsurance + hoaFees)
    };
  };

  const mortgage = calculateMonthlyMortgage();

  const copyShareLink = () => {
    recordRecentView(selectedProperty, 'share');
    navigator.clipboard.writeText(window.location.href);
    showToast("Link Copied", "Property listing link copied to clipboard.", "info");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="bg-[#0d0d0d] rounded-3xl shadow-2xl border border-[#1a1a1a] w-full max-w-5xl my-auto max-h-[92vh] flex flex-col overflow-hidden text-[#e0e0e0]">
        
        {/* Header Bar */}
        <div className="px-6 py-4 border-b border-[#1f1f1f] flex items-center justify-between shrink-0 bg-[#080808]">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase text-black ${selectedProperty.listingType === 'rent' ? 'bg-[#d4af37]' : 'bg-amber-600 text-white'}`}>
              {selectedProperty.listingType === 'rent' ? t.forRent : t.forSale}
            </span>
            <span className="text-xs font-semibold text-[#888888] capitalize">
              {selectedProperty.propertyType} • Built {selectedProperty.yearBuilt}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyShareLink}
              title="Share Listing"
              className="p-2 rounded-xl text-[#a0a0a0] hover:bg-[#151515] hover:text-white"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={() => toggleFavorite(selectedProperty.id)}
              className={`p-2 rounded-xl transition-colors ${isFav ? 'bg-[#d4af37] text-black' : 'bg-[#151515] text-[#a0a0a0] hover:text-white'}`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={closePropertyDetail}
              className="p-2 rounded-xl text-[#666666] hover:text-white hover:bg-[#151515]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Container */}
        <div className="flex-1 overflow-y-auto">
          
          {/* Main Hero & Photo Angle Gallery */}
          <div className="bg-[#050505] p-4 sm:p-6 text-white border-b border-[#181818]">
            
            {/* Main Stage Image Display */}
            <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-[#0a0a0a] border border-[#1f1f1f]">
              <img
                src={currentAngleImage.url}
                alt={currentAngleImage.angleName}
                className="w-full h-full object-cover transition-all duration-300"
              />

              {/* Active Angle Badge */}
              <div className="absolute bottom-4 left-4 bg-[#080808]/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 border border-[#222222]">
                <Camera className="w-4 h-4 text-[#d4af37]" />
                <span>Angle: {currentAngleImage.angleName}</span>
                <span className="text-[#888888]">({activeAngleIndex + 1}/{images.length})</span>
              </div>
            </div>

            {/* Thumbnail Angle Strip */}
            <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
              {images.map((img, idx) => (
                <button
                  key={img.id || idx}
                  onClick={() => setActiveAngleIndex(idx)}
                  className={`relative shrink-0 w-24 sm:w-32 aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all ${
                    idx === activeAngleIndex
                      ? 'border-[#d4af37] ring-1 ring-[#d4af37]/50 scale-105'
                      : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt={img.angleName} className="w-full h-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-[#050505]/90 p-0.5 text-[9px] font-bold text-center truncate">
                    {img.angleName}
                  </div>
                </button>
              ))}
            </div>

          </div>

          {/* Listing Header & Stats */}
          <div className="p-6 border-b border-[#1f1f1f]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#e0e0e0]">
                  {selectedProperty.title}
                </h1>
                <div className="flex items-center gap-1.5 text-[#888888] text-sm mt-1">
                  <MapPin className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>{selectedProperty.address}, {selectedProperty.city}, {selectedProperty.state} {selectedProperty.zipCode}</span>
                </div>
              </div>

              <div className="lg:text-right">
                <div className="text-3xl font-serif font-bold text-[#d4af37] tracking-tight">
                  ₦{selectedProperty.price.toLocaleString()}
                  {selectedProperty.listingType === 'rent' && <span className="text-sm font-sans font-semibold text-[#888888]">{t.perMonth}</span>}
                </div>
                <div className="text-xs text-[#a0a0a0] font-semibold mt-0.5">
                  Est. Mortgage: <span className="text-[#d4af37] font-bold">₦{mortgage.totalMonthly.toLocaleString()}/mo</span>
                </div>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 p-4 bg-[#121212] rounded-2xl border border-[#1f1f1f] text-center">
              <div>
                <span className="text-[10px] font-extrabold uppercase text-[#666666] block">Bedrooms</span>
                <span className="text-lg font-bold text-[#e0e0e0] flex items-center justify-center gap-1 mt-0.5">
                  <Bed className="w-4 h-4 text-[#d4af37]" />
                  {selectedProperty.bedrooms} Beds
                </span>
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase text-[#666666] block">Bathrooms</span>
                <span className="text-lg font-bold text-[#e0e0e0] flex items-center justify-center gap-1 mt-0.5">
                  <Bath className="w-4 h-4 text-[#d4af37]" />
                  {selectedProperty.bathrooms} Baths
                </span>
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase text-[#666666] block">Area Space</span>
                <span className="text-lg font-bold text-[#e0e0e0] flex items-center justify-center gap-1 mt-0.5">
                  <Maximize2 className="w-4 h-4 text-[#d4af37]" />
                  {selectedProperty.sqft.toLocaleString()} sqft
                </span>
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase text-[#666666] block">Year Built</span>
                <span className="text-lg font-bold text-[#e0e0e0] flex items-center justify-center gap-1 mt-0.5">
                  <Calendar className="w-4 h-4 text-[#d4af37]" />
                  {selectedProperty.yearBuilt}
                </span>
              </div>
            </div>

          </div>

          {/* Section Navigation Tabs */}
          <div className="flex border-b border-[#1f1f1f] px-6 bg-[#080808]">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-3.5 px-4 text-xs font-bold border-b-2 transition-all ${
                activeTab === 'overview'
                  ? 'border-[#d4af37] text-[#d4af37]'
                  : 'border-transparent text-[#888888] hover:text-[#e0e0e0]'
              }`}
            >
              {t.overview}
            </button>

            <button
              onClick={() => {
                setActiveTab('calculator');
                recordRecentView(selectedProperty, 'mortgage');
              }}
              className={`py-3.5 px-4 text-xs font-bold border-b-2 transition-all ${
                activeTab === 'calculator'
                  ? 'border-[#d4af37] text-[#d4af37]'
                  : 'border-transparent text-[#888888] hover:text-[#e0e0e0]'
              }`}
            >
              Mortgage Calculator
            </button>
          </div>

          {/* Content Body Grid */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left 2 Columns: Overview & Features */}
            <div className="lg:col-span-2 space-y-8">
              
              {activeTab === 'overview' && (
                <>
                  {/* AI Description Highlight Box */}
                  <div className="p-5 bg-[#121210] rounded-2xl border border-[#d4af37]/25">
                    <div className="flex items-center gap-2 text-[#d4af37] font-bold text-xs uppercase tracking-wider mb-2 font-serif">
                      <Sparkles className="w-4 h-4" />
                      <span>{t.aiDescriptionBadge}</span>
                    </div>
                    <p className="text-[#c0c0c0] text-sm leading-relaxed whitespace-pre-line">
                      {selectedProperty.description}
                    </p>
                  </div>

                  {/* Amenities Matrix */}
                  <div>
                    <h3 className="text-xs font-bold text-[#d4af37] uppercase tracking-wider mb-4 font-serif">
                      {t.featuresAndAmenities}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {selectedProperty.amenities.map(amenity => {
                        const IconComp = amenityIconsMap[amenity] || CheckCircle2;
                        return (
                          <div
                            key={amenity}
                            className="flex items-center gap-2.5 p-3 rounded-xl bg-[#121212] border border-[#1f1f1f] text-xs font-bold text-[#e0e0e0]"
                          >
                            <IconComp className="w-4 h-4 text-[#d4af37] shrink-0" />
                            <span>{amenity}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Neighborhood Location Map */}
                  <div>
                    <h3 className="text-xs font-bold text-[#d4af37] uppercase tracking-wider mb-3 font-serif">
                      {t.locationAndMap}
                    </h3>
                    <div className="p-4 bg-[#121212] rounded-2xl border border-[#1f1f1f] flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#e0e0e0]">
                          {selectedProperty.address}
                        </p>
                        <p className="text-xs text-[#888888]">
                          {selectedProperty.city}, {selectedProperty.state} {selectedProperty.zipCode}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#d4af37] bg-[#1a1810] border border-[#d4af37]/30 px-3 py-1.5 rounded-xl">
                        Lat: {selectedProperty.location.lat}, Lng: {selectedProperty.location.lng}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'calculator' && (
                <div className="p-6 bg-[#121212] rounded-2xl border border-[#1f1f1f] space-y-6">
                  <div className="flex items-center gap-2 text-[#e0e0e0] font-bold text-base font-serif">
                    <Calculator className="w-5 h-5 text-[#d4af37]" />
                    <span>Monthly Payment Estimator</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#888888]">Down Payment ({downPaymentPercent}%)</label>
                      <input
                        type="range"
                        min={5}
                        max={50}
                        step={5}
                        value={downPaymentPercent}
                        onChange={e => setDownPaymentPercent(Number(e.target.value))}
                        className="w-full mt-2 accent-[#d4af37]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#888888]">Interest Rate ({interestRate}%)</label>
                      <input
                        type="range"
                        min={3}
                        max={10}
                        step={0.25}
                        value={interestRate}
                        onChange={e => setInterestRate(Number(e.target.value))}
                        className="w-full mt-2 accent-[#d4af37]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#888888]">Loan Term ({loanTermYears} Years)</label>
                      <select
                        value={loanTermYears}
                        onChange={e => setLoanTermYears(Number(e.target.value))}
                        className="w-full mt-1 p-2 bg-[#1a1a1a] border border-[#222222] rounded-xl text-xs font-bold text-[#e0e0e0]"
                      >
                        <option value={15}>15 Years Fixed</option>
                        <option value={30}>30 Years Fixed</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-4 bg-[#0a0a0a] rounded-2xl border border-[#1f1f1f] space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-[#888888]">
                      <span>Principal & Interest:</span>
                      <span className="font-bold text-[#e0e0e0]">₦{mortgage.principalAndInterest.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-semibold text-[#888888]">
                      <span>Property Taxes (Est.):</span>
                      <span className="font-bold text-[#e0e0e0]">₦{mortgage.propertyTax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-semibold text-[#888888]">
                      <span>Home Insurance:</span>
                      <span className="font-bold text-[#e0e0e0]">₦{mortgage.homeInsurance.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-semibold text-[#888888]">
                      <span>HOA Fees:</span>
                      <span className="font-bold text-[#e0e0e0]">₦{mortgage.hoaFees.toLocaleString()}</span>
                    </div>
                    <div className="pt-2 border-t border-[#1f1f1f] flex justify-between text-sm font-extrabold text-[#d4af37]">
                      <span>Total Estimated Monthly:</span>
                      <span>₦{mortgage.totalMonthly.toLocaleString()}/mo</span>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Integrated Booking Calendar & Agent Card */}
            <div className="space-y-6">
              
              {/* Agent Card */}
              <div className="p-5 bg-[#121212] rounded-3xl border border-[#1f1f1f]">
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img
                      src={selectedProperty.agent.avatar}
                      alt={selectedProperty.agent.name}
                      className="w-12 h-12 rounded-2xl object-cover ring-1 ring-[#d4af37]/40"
                    />
                    {(selectedProperty.agent.verifiedBadge || selectedProperty.agent.verified) && (
                      <span
                        title="LASRERA / Regulatory Certified Gold Shield Agent"
                        className="absolute -bottom-1 -right-1 p-1 bg-[#0a0a0a] rounded-full border border-[#d4af37]/50 shadow-md"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37] fill-[#d4af37]/20" />
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4 className="text-sm font-bold text-[#e0e0e0]">
                        {selectedProperty.agent.name}
                      </h4>
                      {(selectedProperty.agent.verifiedBadge || selectedProperty.agent.verified) && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#d4af37] text-[10px] font-bold tracking-wider shadow-sm">
                          <ShieldCheck className="w-3 h-3 fill-current" />
                          <span>GOLD SHIELD VERIFIED</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#888888]">
                      {selectedProperty.agent.role} {selectedProperty.agent.agencyName ? `• ${selectedProperty.agent.agencyName}` : ''}
                    </p>
                    {selectedProperty.agent.badgeNumber && (
                      <p className="text-[10px] font-mono text-[#d4af37]/80 mt-0.5">
                        License: {selectedProperty.agent.badgeNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-xs font-semibold text-[#a0a0a0]">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>{selectedProperty.agent.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>{selectedProperty.agent.email}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    recordRecentView(selectedProperty, 'inquiry');
                    startNewConversation(selectedProperty, "Hello! I have a question regarding this listing.");
                    setActiveModal('messages');
                  }}
                  className="w-full mt-4 py-2.5 bg-[#1a1a1a] hover:bg-[#222222] border border-[#222222] text-[#e0e0e0] text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-[#d4af37]" />
                  <span>Send In-App Message</span>
                </button>
              </div>

              {/* Integrated Viewing Booking Calendar */}
              <div className="p-5 bg-[#121212] rounded-3xl border border-[#1f1f1f] shadow-xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-[#1a1810] text-[#d4af37] border border-[#d4af37]/30 rounded-xl">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#e0e0e0] font-serif">
                      {t.scheduleViewing}
                    </h4>
                    <p className="text-[11px] text-[#888888]">Pick date & time for tour</p>
                  </div>
                </div>

                {bookingSubmitted ? (
                  <div className="p-4 bg-[#101f15] border border-emerald-900/60 text-center rounded-2xl space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                    <h5 className="text-xs font-bold text-emerald-300">
                      {t.bookingSuccess}
                    </h5>
                    <p className="text-[11px] text-emerald-400">
                      Confirmed for {selectedDate} at {selectedTimeSlot}. Added to your viewing calendar.
                    </p>
                    <button
                      onClick={() => setBookingSubmitted(false)}
                      className="mt-2 text-[11px] font-bold text-[#d4af37] underline"
                    >
                      Book Another Time
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleConfirmBooking} className="space-y-4">
                    
                    {/* Tour Type Segment */}
                    <div className="flex p-1 bg-[#0a0a0a] rounded-xl border border-[#1f1f1f]">
                      <button
                        type="button"
                        onClick={() => setTourType('in_person')}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                          tourType === 'in_person'
                            ? 'bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/30 shadow-sm'
                            : 'text-[#888888]'
                        }`}
                      >
                        {t.inPersonTour}
                      </button>
                      <button
                        type="button"
                        onClick={() => setTourType('virtual_video')}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                          tourType === 'virtual_video'
                            ? 'bg-[#1a1a1a] text-[#d4af37] border border-[#d4af37]/30 shadow-sm'
                            : 'text-[#888888]'
                        }`}
                      >
                        {t.virtualVideoTour}
                      </button>
                    </div>

                    {/* Date Picker */}
                    <div>
                      <label className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block mb-1">
                        Select Date
                      </label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={e => setSelectedDate(e.target.value)}
                        className="w-full p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-bold text-[#e0e0e0]"
                        required
                      />
                    </div>

                    {/* Time Slots */}
                    <div>
                      <label className="text-[11px] font-bold text-[#888888] uppercase tracking-wider block mb-1">
                        Select Time Slot
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {availableTimeSlots.map(slot => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTimeSlot(slot)}
                            className={`py-1.5 px-2 rounded-xl text-xs font-bold transition-all border ${
                              selectedTimeSlot === slot
                                ? 'bg-[#d4af37] border-[#d4af37] text-black shadow-md'
                                : 'bg-[#0a0a0a] border-[#1f1f1f] text-[#a0a0a0] hover:border-[#333333]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Optional Notes */}
                    <div>
                      <textarea
                        value={bookingNotes}
                        onChange={e => setBookingNotes(e.target.value)}
                        placeholder={t.notesOptional}
                        rows={2}
                        className="w-full p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs text-[#e0e0e0] placeholder-[#666666]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#d4af37] hover:bg-[#c5a028] text-black text-xs font-bold rounded-xl shadow-lg transition-all hover:scale-[1.01]"
                    >
                      {t.confirmBooking}
                    </button>

                  </form>
                )}
              </div>

            </div>

          </div>

          {/* Other Recently Viewed Properties Quick Switch */}
          {recentViews.filter(r => r.propertyId !== selectedProperty.id).length > 0 && (
            <div className="p-6 pt-0 border-t border-[#1a1a1a] mt-4">
              <div className="flex items-center justify-between mb-3 pt-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#e0e0e0] font-serif">
                    Other Recently Viewed Properties
                  </h4>
                </div>
                <button
                  onClick={() => setActiveModal('recent_views')}
                  className="text-[11px] font-semibold text-[#d4af37] hover:underline"
                >
                  View All ({recentViews.length})
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {recentViews
                  .filter(r => r.propertyId !== selectedProperty.id)
                  .slice(0, 4)
                  .map(item => {
                    const prop = recentProperties.find(p => p.id === item.propertyId) || item.propertySnapshot;
                    const heroImg = prop.images[0]?.url || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=400&q=80';
                    return (
                      <div
                        key={item.propertyId}
                        onClick={() => {
                          openPropertyDetail(prop);
                          setActiveAngleIndex(0);
                          setActiveTab('overview');
                        }}
                        className="group bg-[#111111] hover:bg-[#161616] border border-[#202020] hover:border-[#d4af37]/60 rounded-xl p-2 cursor-pointer transition-all shadow-md"
                      >
                        <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#050505] mb-1.5 relative">
                          <img src={heroImg} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          <span className="absolute top-1 left-1 px-1 py-0.5 rounded text-[8px] font-bold uppercase bg-[#d4af37] text-black">
                            {prop.listingType}
                          </span>
                        </div>
                        <h5 className="text-[11px] font-bold text-[#e0e0e0] truncate group-hover:text-[#d4af37]">
                          {prop.title}
                        </h5>
                        <p className="text-[10px] text-[#777777] truncate">{prop.city}</p>
                        <p className="text-[11px] font-extrabold text-[#d4af37] mt-0.5">
                          ₦{prop.price.toLocaleString()}
                        </p>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
