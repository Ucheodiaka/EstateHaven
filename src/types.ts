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
  verifiedBadge?: boolean;
  lasreraRegNo?: string;
  niesvRegNo?: string;
  badgeNumber?: string;
  credentialsCount?: number;
  verifiedAt?: string;
}

export type ApprovalStatus = 'approved' | 'pending_review' | 'rejected';

export type AgentCredentialType = 
  | 'lasrera_license'
  | 'niesv_membership'
  | 'cac_registration'
  | 'scuml_certificate'
  | 'esvarbon_license'
  | 'professional_indemnity_insurance'
  | 'lasrera_cert' 
  | 'niesv_seal' 
  | 'cac_incorporation' 
  | 'government_id' 
  | 'tax_compliance' 
  | 'realtor_board';

export interface AgentCredential {
  id: string;
  agentId: string;
  agentName: string;
  agentEmail: string;
  agentAvatar?: string;
  agencyName?: string;
  credentialType?: AgentCredentialType;
  type?: AgentCredentialType;
  title: string;
  credentialNumber?: string;
  licenseNumber?: string;
  issuingBody?: string;
  issuingAuthority?: string;
  fileUrl?: string;
  documentUrl?: string;
  fileName?: string;
  fileSize?: string;
  issueDate?: string;
  expiryDate?: string;
  status: 'pending' | 'verified' | 'rejected';
  notes?: string;
  rejectionReason?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  submittedAt: string;
}

export type PropertyDocumentType = 
  | 'c_of_o' 
  | 'deed_of_assignment' 
  | 'survey_plan' 
  | 'building_permit' 
  | 'tax_clearance' 
  | 'owner_id' 
  | 'structural_report';

export interface PropertyDocument {
  id: string;
  name: string;
  type: PropertyDocumentType;
  fileUrl?: string;
  fileSize: string;
  uploadedAt: string;
  verified: boolean;
  verifiedBy?: string;
  verifiedAt?: string;
  notes?: string;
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
  approvalStatus?: ApprovalStatus;
  rejectionReason?: string;
  approvalNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  documents?: PropertyDocument[];
  submittedBy?: {
    userId: string;
    userName: string;
    userEmail: string;
    role: string;
    submittedAt?: string;
  };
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

export type UserRole = 'buyer' | 'agent' | 'landlord' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar: string;
  phone: string;
  bio: string;
  agencyName?: string;
  verifiedBadge?: boolean;
  badgeNumber?: string;
  agentVerificationStatus?: 'unverified' | 'pending' | 'verified' | 'rejected';
  lasreraRegNo?: string;
  niesvRegNo?: string;
  verifiedAt?: string;
  verifiedBy?: string;
  credentialsCount?: number;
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
  type: 'listing_alert' | 'viewing' | 'message' | 'system' | 'agent_verification';
  read: boolean;
  propertyId?: string;
  actionUrl?: string;
}

export type ViewMode = 'grid' | 'map' | 'split';

export type AppView = 'landing' | 'explore' | 'user_dashboard' | 'admin_panel';

export type UserDashboardTab = 
  | 'overview' 
  | 'saved' 
  | 'bookings' 
  | 'messages' 
  | 'alerts' 
  | 'listings' 
  | 'credentials'
  | 'history' 
  | 'settings';

export type AdminPanelTab = 
  | 'analytics' 
  | 'approvals' 
  | 'verifications'
  | 'agent_verifications'
  | 'documents' 
  | 'users' 
  | 'logs';

export type RecentInteractionType = 'detail' | '3dtour' | 'mortgage' | 'inquiry' | 'booking' | 'share';

export interface RecentViewInteractions {
  viewCount: number;
  openedDetail?: boolean;
  viewed3DTour?: boolean;
  calculatedMortgage?: boolean;
  contactedAgent?: boolean;
  scheduledTour?: boolean;
  shared?: boolean;
}

export interface RecentViewItem {
  propertyId: string;
  viewedAt: string; // ISO format string
  viewedTimestamp: number;
  interactions: RecentViewInteractions;
  propertySnapshot: Property;
}
