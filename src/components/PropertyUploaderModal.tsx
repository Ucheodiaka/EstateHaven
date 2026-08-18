import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PropertyType, ListingType, PropertyImage, PropertyDocument } from '../types';
import {
  X,
  PlusCircle,
  Sparkles,
  Camera,
  Trash2,
  CheckCircle2,
  Building2,
  Sliders,
  DollarSign,
  Wand2,
  ArrowRight,
  ArrowLeft,
  FileCheck,
  FileText,
  ShieldCheck,
  UploadCloud,
  Plus
} from 'lucide-react';

export const PropertyUploaderModal: React.FC = () => {
  const {
    t,
    activeModal,
    setActiveModal,
    addProperty,
    currentUser,
    showToast
  } = useApp();

  const [step, setStep] = useState<number>(1);

  // Form Fields State
  const [title, setTitle] = useState<string>('');
  const [listingType, setListingType] = useState<ListingType>('rent');
  const [propertyType, setPropertyType] = useState<PropertyType>('apartment');
  const [price, setPrice] = useState<number>(3500000);
  const [bedrooms, setBedrooms] = useState<number>(2);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [sqft, setSqft] = useState<number>(1400);
  const [address, setAddress] = useState<string>('');
  const [city, setCity] = useState<string>('Lagos');
  const [state, setState] = useState<string>('Lagos State');
  const [zipCode, setZipCode] = useState<string>('101241');
  const [yearBuilt, setYearBuilt] = useState<number>(2024);
  const [amenities, setAmenities] = useState<string[]>(['Pool', 'Air Conditioning', 'Garage/Parking']);
  const [description, setDescription] = useState<string>('');
  const [tagline, setTagline] = useState<string>('');

  // AI Loading state
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [isPriceEstimating, setIsPriceEstimating] = useState<boolean>(false);

  // Photos & Angles state
  const [images, setImages] = useState<PropertyImage[]>([
    {
      id: 'img-new-1',
      url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      angleName: 'Front Exterior View',
      category: 'exterior'
    },
    {
      id: 'img-new-2',
      url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      angleName: 'Living Room & Terrace',
      category: 'living'
    },
    {
      id: 'img-new-3',
      url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      angleName: 'Chef Kitchen & Island',
      category: 'kitchen'
    }
  ]);

  const [newImgUrl, setNewImgUrl] = useState<string>('');
  const [newAngleName, setNewAngleName] = useState<string>('Primary Bedroom Suite');

  // Legal Title & Compliance Documents state
  const [documents, setDocuments] = useState<PropertyDocument[]>([
    {
      id: `doc-${Date.now()}-1`,
      name: 'Registered Title Deed & Survey Plan',
      type: 'c_of_o',
      fileSize: '3.2 MB',
      uploadedAt: new Date().toISOString().split('T')[0],
      verified: false,
      notes: 'Official document stamped by Land Registry'
    }
  ]);
  const [newDocName, setNewDocName] = useState<string>('');
  const [newDocType, setNewDocType] = useState<PropertyDocument['type']>('c_of_o');

  if (activeModal !== 'post_property') return null;

  const samplePhotoOptions = [
    { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', angle: 'Exterior Pool & Yard' },
    { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', angle: 'Sunset Balcony View' },
    { url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80', angle: 'Master Suite Sanctuary' },
    { url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80', angle: 'Luxury Spa Bathroom' }
  ];

  const handleAddPhoto = () => {
    if (!newImgUrl.trim()) return;
    setImages(prev => [
      ...prev,
      {
        id: `img-${Date.now()}`,
        url: newImgUrl.trim(),
        angleName: newAngleName || 'Property Angle',
        category: 'interior'
      }
    ]);
    setNewImgUrl('');
  };

  const handleRemovePhoto = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const handleAddDocument = () => {
    if (!newDocName.trim()) return;
    setDocuments(prev => [
      ...prev,
      {
        id: `doc-${Date.now()}`,
        name: newDocName.trim(),
        type: newDocType,
        fileSize: '2.5 MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        verified: false,
        notes: 'Submitted for compliance audit.'
      }
    ]);
    setNewDocName('');
  };

  const handleRemoveDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  // AI Description Generation with Gemini API endpoint
  const handleGenerateAiDescription = async () => {
    setIsAiLoading(true);
    try {
      const res = await fetch('/api/generate-description', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          listingType,
          propertyType,
          bedrooms,
          bathrooms,
          sqft,
          city,
          amenities
        })
      });

      const data = await res.json();
      if (data.success) {
        setDescription(data.description);
        if (data.tagline) setTagline(data.tagline);
        showToast("Gemini AI Description Generated!", "Auto-crafted listing summary and highlights.", "success");
      }
    } catch (e) {
      console.error(e);
      showToast("Notice", "Generated standard description template.", "info");
    } finally {
      setIsAiLoading(false);
    }
  };

  // AI Price Estimator
  const handleEstimatePrice = async () => {
    setIsPriceEstimating(true);
    try {
      const res = await fetch('/api/estimate-price', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listingType,
          propertyType,
          bedrooms,
          bathrooms,
          sqft,
          city,
          amenities
        })
      });

      const data = await res.json();
      if (data.success && data.estimatedPrice) {
        setPrice(data.estimatedPrice);
        showToast("AI Price Estimate Applied", `Updated price to market value ₦${data.estimatedPrice.toLocaleString()}`, "success");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsPriceEstimating(false);
    }
  };

  const handleSubmitListing = (e: React.FormEvent) => {
    e.preventDefault();
    addProperty({
      title: title || `${bedrooms} Bed ${propertyType} in ${city}`,
      description: description || `Modern ${bedrooms}-bedroom property in prime ${city} neighborhood.`,
      tagline: tagline || `Spacious ${propertyType} with luxury finishes`,
      price,
      listingType,
      propertyType,
      bedrooms,
      bathrooms,
      sqft,
      address: address || '100 Admiralty Way, Lekki Phase 1',
      city,
      state,
      zipCode,
      location: { lat: 6.4474, lng: 3.4731 },
      images: images.length > 0 ? images : samplePhotoOptions.slice(0, 2).map((s, i) => ({ id: `s-${i}`, url: s.url, angleName: s.angle, category: 'exterior' })),
      documents: documents.length > 0 ? documents : undefined,
      amenities,
      agent: {
        id: currentUser.id,
        name: currentUser.name,
        role: currentUser.role === 'buyer' ? 'Agent' : (currentUser.role === 'landlord' ? 'Landlord' : 'Agent'),
        avatar: currentUser.avatar,
        phone: currentUser.phone,
        email: currentUser.email,
        rating: 5.0,
        reviewsCount: 1,
        verified: true
      },
      yearBuilt,
      pricePeriod: listingType === 'rent' ? 'month' : 'total',
      status: 'available',
      featured: true
    });

    setActiveModal('none');
  };

  const amenitiesList = [
    'Pool', 'Garage/Parking', 'Air Conditioning', 'Gym', 'Pet Friendly',
    'Balcony', 'Fireplace', 'Waterfront', 'Garden', 'EV Charging',
    'Security System', 'Storage', 'Elevator', 'Solar Panels', 'In-unit Laundry'
  ];

  const handleAmenityCheck = (item: string) => {
    setAmenities(prev =>
      prev.includes(item) ? prev.filter(a => a !== item) : [...prev, item]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0d0d0d] rounded-3xl shadow-2xl border border-[#1a1a1a] w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden text-[#e0e0e0]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#1f1f1f] flex items-center justify-between shrink-0 bg-[#080808]">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#1a1810] text-[#d4af37] border border-[#d4af37]/30 rounded-xl">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-[#e0e0e0]">
                {t.postPropertyTitle}
              </h3>
              <p className="text-xs text-[#888888]">List for rent or sale with multi-angle photos</p>
            </div>
          </div>
          <button
            onClick={() => setActiveModal('none')}
            className="p-2 rounded-xl text-[#666666] hover:text-white hover:bg-[#151515]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-4 border-b border-[#1f1f1f] bg-[#080808] text-[10px] font-bold text-center">
          <button
            onClick={() => setStep(1)}
            className={`py-2.5 transition-colors ${step === 1 ? 'bg-[#d4af37] text-black' : 'text-[#888888] hover:text-[#e0e0e0]'}`}
          >
            1. Details
          </button>
          <button
            onClick={() => setStep(2)}
            className={`py-2.5 transition-colors ${step === 2 ? 'bg-[#d4af37] text-black' : 'text-[#888888] hover:text-[#e0e0e0]'}`}
          >
            2. Amenities
          </button>
          <button
            onClick={() => setStep(3)}
            className={`py-2.5 transition-colors ${step === 3 ? 'bg-[#d4af37] text-black' : 'text-[#888888] hover:text-[#e0e0e0]'}`}
          >
            3. Photos & Title Docs
          </button>
          <button
            onClick={() => setStep(4)}
            className={`py-2.5 transition-colors ${step === 4 ? 'bg-[#d4af37] text-black' : 'text-[#888888] hover:text-[#e0e0e0]'}`}
          >
            4. AI Copy & Submit
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#d4af37] font-serif">Listing Purpose</label>
                <div className="flex gap-3 mt-1">
                  <button
                    type="button"
                    onClick={() => setListingType('rent')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${listingType === 'rent' ? 'bg-[#d4af37] text-black' : 'bg-[#121212] text-[#888888] border border-[#1f1f1f]'}`}
                  >
                    For Rent
                  </button>
                  <button
                    type="button"
                    onClick={() => setListingType('sale')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${listingType === 'sale' ? 'bg-[#d4af37] text-black' : 'bg-[#121212] text-[#888888] border border-[#1f1f1f]'}`}
                  >
                    For Sale
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#e0e0e0]">Property Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Modern Oceanfront Penthouse"
                  className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-semibold text-[#e0e0e0]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#e0e0e0]">Property Type</label>
                  <select
                    value={propertyType}
                    onChange={e => setPropertyType(e.target.value as PropertyType)}
                    className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-semibold text-[#e0e0e0]"
                  >
                    <option value="apartment">Apartment</option>
                    <option value="house">Single Family House</option>
                    <option value="villa">Villa</option>
                    <option value="condo">Condo</option>
                    <option value="studio">Studio</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#e0e0e0]">Price (₦)</label>
                    <button
                      type="button"
                      onClick={handleEstimatePrice}
                      disabled={isPriceEstimating}
                      className="text-[10px] font-bold text-[#d4af37] hover:underline flex items-center gap-1"
                    >
                      <Wand2 className="w-3 h-3" />
                      {isPriceEstimating ? 'Estimating...' : 'AI Estimate'}
                    </button>
                  </div>
                  <input
                    type="number"
                    value={price}
                    onChange={e => setPrice(Number(e.target.value))}
                    className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-bold text-[#e0e0e0]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#e0e0e0]">Street Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    placeholder="e.g. 1421 S Miami Ave"
                    className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs text-[#e0e0e0]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#e0e0e0]">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    placeholder="e.g. Miami"
                    className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs text-[#e0e0e0]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#e0e0e0]">Bedrooms</label>
                  <input
                    type="number"
                    value={bedrooms}
                    onChange={e => setBedrooms(Number(e.target.value))}
                    className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-bold text-[#e0e0e0]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#e0e0e0]">Bathrooms</label>
                  <input
                    type="number"
                    step="0.5"
                    value={bathrooms}
                    onChange={e => setBathrooms(Number(e.target.value))}
                    className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-bold text-[#e0e0e0]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#e0e0e0]">Sq Ft</label>
                  <input
                    type="number"
                    value={sqft}
                    onChange={e => setSqft(Number(e.target.value))}
                    className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-bold text-[#e0e0e0]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#d4af37] font-serif mb-2 block">
                  Included Amenities
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {amenitiesList.map(a => {
                    const isChecked = amenities.includes(a);
                    return (
                      <button
                        key={a}
                        type="button"
                        onClick={() => handleAmenityCheck(a)}
                        className={`p-2 rounded-xl text-xs font-semibold text-left border ${
                          isChecked ? 'bg-[#1a1810] border-[#d4af37]/50 text-[#d4af37]' : 'bg-[#121212] border-[#1f1f1f] text-[#a0a0a0]'
                        }`}
                      >
                        {a}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-[#d4af37] font-serif uppercase tracking-wider mb-1">
                  Upload Multi-Angle Photos
                </h4>
                <p className="text-[11px] text-[#888888]">
                  Tag each photo with specific angle views (e.g. Exterior, Gourmet Kitchen, Primary Suite, Pool Deck)
                </p>
              </div>

              {/* Angle Upload Controls */}
              <div className="p-3 bg-[#121212] rounded-2xl border border-[#1f1f1f] space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newImgUrl}
                    onChange={e => setNewImgUrl(e.target.value)}
                    placeholder="Paste Photo URL (or use samples below)..."
                    className="p-2 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs text-[#e0e0e0]"
                  />
                  <input
                    type="text"
                    value={newAngleName}
                    onChange={e => setNewAngleName(e.target.value)}
                    placeholder="Angle Tag (e.g. Master Bedroom)"
                    className="p-2 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs text-[#e0e0e0]"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddPhoto}
                  className="w-full py-2 bg-[#d4af37] hover:bg-[#c5a028] text-black text-xs font-bold rounded-xl flex items-center justify-center gap-1.5"
                >
                  <PlusCircle className="w-4 h-4" />
                  {t.addPhotoAngle}
                </button>
              </div>

              {/* Sample Photo Pickers */}
              <div>
                <p className="text-[10px] font-bold text-[#888888] uppercase tracking-wider mb-2">
                  Quick Sample Stock Photos:
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {samplePhotoOptions.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setImages(prev => [
                          ...prev,
                          { id: `s-${Date.now()}-${idx}`, url: s.url, angleName: s.angle, category: 'interior' }
                        ]);
                      }}
                      className="aspect-video rounded-lg overflow-hidden border border-[#222222] hover:border-[#d4af37] relative group"
                    >
                      <img src={s.url} alt={s.angle} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/60 text-white text-[9px] font-bold p-1 flex items-end opacity-0 group-hover:opacity-100 transition-opacity">
                        + Add {s.angle}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Photos List */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {images.map(img => (
                  <div key={img.id} className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#1f1f1f] group">
                    <img src={img.url} alt={img.angleName} className="w-full h-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 bg-[#080808]/90 text-[#e0e0e0] text-[10px] font-bold p-1 truncate">
                      {img.angleName}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(img.id)}
                      className="absolute top-1.5 right-1.5 p-1 bg-rose-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Title & Legal Documents Section */}
              <div className="space-y-3 pt-4 border-t border-[#1f1f1f]">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-serif font-bold text-[#d4af37] flex items-center gap-1.5">
                    <FileCheck className="w-4 h-4" />
                    Property Title & Legal Documents ({documents.length})
                  </h4>
                  <span className="text-[10px] text-[#777]">Certified verification documents</span>
                </div>

                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[11px] text-amber-300/90 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    Administrators inspect attached title certificates (e.g. C of O, Governor's Consent, Survey Plan) to grant the official "Verified Title" badge.
                  </span>
                </div>

                {/* Add Document Row */}
                <div className="p-3 bg-[#121212] rounded-2xl border border-[#1f1f1f] space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="Document Name (e.g. Registered C of O No. 49)..."
                      value={newDocName}
                      onChange={e => setNewDocName(e.target.value)}
                      className="col-span-2 p-2 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs text-[#e0e0e0]"
                    />
                    <select
                      value={newDocType}
                      onChange={e => setNewDocType(e.target.value as any)}
                      className="p-2 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs text-[#e0e0e0]"
                    >
                      <option value="c_of_o">Certificate of Occupancy (C of O)</option>
                      <option value="survey_plan">Cadastral Survey Plan</option>
                      <option value="deed_of_assignment">Deed of Assignment</option>
                      <option value="building_permit">Building Permit Approval</option>
                      <option value="owner_id">Vendor Government ID</option>
                    </select>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleAddDocument}
                      className="px-3.5 py-1.5 bg-[#252525] hover:bg-[#333] text-[#d4af37] text-xs font-bold rounded-xl flex items-center gap-1 border border-[#d4af37]/30"
                    >
                      <UploadCloud className="w-3.5 h-3.5" /> Attach Document
                    </button>
                  </div>
                </div>

                {/* Document List */}
                <div className="space-y-2">
                  {documents.map(doc => (
                    <div key={doc.id} className="p-2.5 bg-[#141414] rounded-xl border border-[#222] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4 text-[#d4af37]" />
                        <div>
                          <span className="font-bold text-[#f0f0f0] block">{doc.name}</span>
                          <span className="text-[10px] text-[#777] uppercase">{doc.type.replace(/_/g, ' ')} • {doc.fileSize}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveDocument(doc.id)}
                        className="text-[#666] hover:text-red-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="p-4 bg-[#121210] rounded-2xl border border-[#d4af37]/30 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#d4af37] font-serif flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    Gemini AI Description Copywriter
                  </h4>
                  <p className="text-[11px] text-[#a0a0a0]">
                    Auto-generate engaging property description copy based on your specs
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateAiDescription}
                  disabled={isAiLoading}
                  className="px-3.5 py-2 bg-[#d4af37] hover:bg-[#c5a028] text-black text-xs font-bold rounded-xl shrink-0 flex items-center gap-1.5"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  {isAiLoading ? 'Writing...' : t.generateAiDescription}
                </button>
              </div>

              <div>
                <label className="text-xs font-bold text-[#e0e0e0]">Listing Headline / Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={e => setTagline(e.target.value)}
                  placeholder="e.g. Stunning Waterfront Residence with Panoramic Views"
                  className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-semibold text-[#e0e0e0]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#e0e0e0]">Property Description</label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  rows={5}
                  placeholder="Enter full property description..."
                  className="w-full mt-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs leading-relaxed text-[#e0e0e0]"
                />
              </div>

              <div className="p-3 bg-[#111] rounded-2xl border border-[#222] text-xs text-[#888] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>
                  By submitting, your listing enters the Admin Review Hub. Once documents and photos are verified, it will immediately be published to the public marketplace.
                </span>
              </div>
            </div>
          )}

        </div>

        {/* Footer Navigation */}
        <div className="px-6 py-4 border-t border-[#1f1f1f] flex items-center justify-between bg-[#080808] shrink-0">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-1 text-xs font-bold text-[#888888] hover:text-[#e0e0e0]"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          ) : <div />}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-1 px-5 py-2 bg-[#d4af37] hover:bg-[#c5a028] text-black text-xs font-bold rounded-xl"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmitListing}
              className="flex items-center gap-1 px-6 py-2.5 bg-[#d4af37] hover:bg-[#c5a028] text-black text-xs font-bold rounded-xl shadow-lg"
            >
              <CheckCircle2 className="w-4 h-4" /> {t.publishListing}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
