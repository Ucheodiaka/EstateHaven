export type ListingType = 'rent' | 'sale';

export type PropertyType = 
  | 'house' 
  | 'apartment' 
  | 'villa' 
  | 'condo' 
  | 'townhouse' 
  | 'commercial' 
  | 'studio';

export type ImageCategory = 
  | 'exterior' 
  | 'living' 
  | 'kitchen' 
  | 'bedroom' 
  | 'bathroom' 
  | 'interior'
  | 'amenity' 
  | 'floorplan'
  | 'aerial';

export interface PropertyImage {
  id: string;
  url: string;
  angleName: string; // e.g. "Front Exterior", "Living Room", "Gourmet Kitchen", "Primary Bedroom", "Luxury Ensuite Bath", "Patio & Pool", "Floor Plan"
  category: ImageCategory;
}

export interface AgentInfo {
  id: string;
  name: string;
  role: 'Agent' | 'Landlord' | 'Owner';
  avatar: string;
  phone: string;
  email: string;
  agencyName?: string;
  rating: number;
  reviewsCount: number;
  verified: boolean;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  tagline?: string;
  price: number;
  listingType: ListingType;
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  location: {
    lat: number;
    lng: number;
  };
  images: PropertyImage[];
  amenities: string[];
  agent: AgentInfo;
  yearBuilt: number;
  pricePeriod?: 'month' | 'year' | 'total';
  status: 'available' | 'pending' | 'sold';
  featured?: boolean;
  viewsCount: number;
  virtualTourUrl?: string;
  createdAt: string;
}

export interface UserPreferences {
  alertEmails: boolean;
  pushNotifications: boolean;
  currency: 'USD' | 'EUR' | 'GBP' | 'CAD';
  language: 'en' | 'es' | 'fr' | 'de' | 'zh' | 'ar';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'buyer' | 'agent' | 'landlord';
  avatar: string;
  phone: string;
  bio: string;
  agencyName?: string;
  verifiedBadge?: boolean;
  preferences: UserPreferences;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  receiverId: string;
  propertyId?: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyPrice: number;
  propertyListingType: ListingType;
  propertyImage: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  participantRole: string;
  unreadCount: number;
  lastMessage: string;
  lastMessageTime: string;
}

export interface ViewingBooking {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  propertyAddress: string;
  propertyPrice: number;
  propertyListingType: ListingType;
  agentId: string;
  agentName: string;
  agentPhone: string;
  agentEmail: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:00 AM", "02:30 PM"
  tourType: 'in_person' | 'virtual_video';
  status: 'confirmed' | 'pending' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface SearchCriteria {
  searchQuery: string;
  listingType: 'all' | 'rent' | 'sale';
  minPrice: number;
  maxPrice: number;
  propertyTypes: PropertyType[];
  minBeds: number;
  minBaths: number;
  minSqft: number;
  amenities: string[];
  city: string;
}

export interface SavedSearch {
  id: string;
  name: string;
  criteria: SearchCriteria;
  emailAlerts: boolean;
  pushAlerts: boolean;
  lastMatchedCount: number;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  type: 'listing_alert' | 'viewing' | 'message' | 'system';
  read: boolean;
  propertyId?: string;
  actionUrl?: string;
}

export type ViewMode = 'grid' | 'map' | 'split';
