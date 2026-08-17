import { Property, User, Conversation, Message, ViewingBooking, SavedSearch, AppNotification } from '../types';

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'prop-101',
    title: 'The Skyview Penthouse & Sky Garden',
    tagline: 'Ultra-luxury duplex penthouse with 360° panoramic city skyline views',
    description: 'Experience unparalleled luxury in this masterfully crafted duplex penthouse located in prestigious Brickell. Featuring 14-foot floor-to-ceiling glass walls, a private rooftop infinity pool, Italian Poliform kitchen with Sub-Zero & Wolf appliances, and a smart home automation system.',
    price: 12500,
    listingType: 'rent',
    propertyType: 'apartment',
    bedrooms: 4,
    bathrooms: 4.5,
    sqft: 4200,
    address: '1421 S Miami Ave, Penthouse 48',
    city: 'Miami',
    state: 'FL',
    zipCode: '33130',
    location: { lat: 25.7617, lng: -80.1918 },
    images: [
      {
        id: 'img-1',
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Rooftop Infinity Pool & Terrace',
        category: 'exterior'
      },
      {
        id: 'img-2',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Great Room Living Area',
        category: 'living'
      },
      {
        id: 'img-3',
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Italian Chef Kitchen & Island',
        category: 'kitchen'
      },
      {
        id: 'img-4',
        url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Primary Bedroom Suite',
        category: 'bedroom'
      },
      {
        id: 'img-5',
        url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Spa-Inspired Primary Bath',
        category: 'bathroom'
      },
      {
        id: 'img-6',
        url: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Private Elevator Entrance & Foyer',
        category: 'interior'
      }
    ],
    amenities: ['Pool', 'Garage/Parking', 'Air Conditioning', 'Gym', 'Pet Friendly', 'Balcony', 'EV Charging', 'Elevator', 'Security System', 'Waterfront', 'Storage'],
    agent: {
      id: 'agent-1',
      name: 'Sarah Jenkins',
      role: 'Agent',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
      phone: '+1 (305) 892-4100',
      email: 's.jenkins@premierrealty.com',
      agencyName: 'Premier Coastal Realty',
      rating: 4.9,
      reviewsCount: 42,
      verified: true
    },
    yearBuilt: 2022,
    pricePeriod: 'month',
    status: 'available',
    featured: true,
    viewsCount: 1420,
    createdAt: '2026-08-01'
  },
  {
    id: 'prop-102',
    title: 'Modern Waterfront Villa with Private Dock',
    tagline: 'Secluded coastal retreat with deepwater boat slip and tropical garden',
    description: 'A contemporary architectural gem on the Venetian Islands. Boasts open-concept indoor-outdoor living, custom hardwood floors, zero-edge heated salt pool, summer kitchen, and a private dock accommodating yachts up to 60ft.',
    price: 4850000,
    listingType: 'sale',
    propertyType: 'villa',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 5800,
    address: '840 San Marino Dr',
    city: 'Miami Beach',
    state: 'FL',
    zipCode: '33139',
    location: { lat: 25.7891, lng: -80.1554 },
    images: [
      {
        id: 'img-201',
        url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Waterfront Elevation & Sunset Deck',
        category: 'exterior'
      },
      {
        id: 'img-202',
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Sunlit Living Pavilion',
        category: 'living'
      },
      {
        id: 'img-203',
        url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Gourmet Kitchen & Marble Island',
        category: 'kitchen'
      },
      {
        id: 'img-204',
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Resort Style Pool & Dock',
        category: 'amenity'
      },
      {
        id: 'img-205',
        url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Master Bedroom Ocean View',
        category: 'bedroom'
      }
    ],
    amenities: ['Pool', 'Garage/Parking', 'Air Conditioning', 'Pet Friendly', 'Balcony', 'Fireplace', 'Waterfront', 'Garden', 'Solar Panels', 'Security System'],
    agent: {
      id: 'agent-2',
      name: 'David Miller',
      role: 'Landlord',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=250&q=80',
      phone: '+1 (305) 551-9022',
      email: 'david@urbanliving.com',
      agencyName: 'Urban Living Real Estate',
      rating: 4.8,
      reviewsCount: 28,
      verified: true
    },
    yearBuilt: 2023,
    pricePeriod: 'total',
    status: 'available',
    featured: true,
    viewsCount: 2180,
    createdAt: '2026-08-05'
  },
  {
    id: 'prop-103',
    title: 'Historic Soho Loft with Exposed Brick',
    tagline: 'Charming authentic artist loft in high-demand West Soho',
    description: 'Soaring 12-foot timber-beamed ceilings, oversized south-facing casement windows, restored exposed brickwork, and rich dark hardwood floors. Features a private key-drop elevator entrance, chef’s kitchen, and renovated marble bath.',
    price: 5200,
    listingType: 'rent',
    propertyType: 'apartment',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1650,
    address: '112 Prince St, Apt 3B',
    city: 'New York',
    state: 'NY',
    zipCode: '10012',
    location: { lat: 40.7250, lng: -73.9980 },
    images: [
      {
        id: 'img-301',
        url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Exposed Brick Living Gallery',
        category: 'living'
      },
      {
        id: 'img-302',
        url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Open Concept Kitchen',
        category: 'kitchen'
      },
      {
        id: 'img-303',
        url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Loft Bedroom & Skylight',
        category: 'bedroom'
      },
      {
        id: 'img-304',
        url: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Soho Facade Exterior',
        category: 'exterior'
      }
    ],
    amenities: ['Air Conditioning', 'Pet Friendly', 'Fireplace', 'Elevator', 'In-unit Laundry', 'Storage'],
    agent: {
      id: 'agent-1',
      name: 'Sarah Jenkins',
      role: 'Agent',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
      phone: '+1 (305) 892-4100',
      email: 's.jenkins@premierrealty.com',
      agencyName: 'Premier Coastal Realty',
      rating: 4.9,
      reviewsCount: 42,
      verified: true
    },
    yearBuilt: 1910,
    pricePeriod: 'month',
    status: 'available',
    featured: false,
    viewsCount: 980,
    createdAt: '2026-08-08'
  },
  {
    id: 'prop-104',
    title: 'Hollywood Hills Mid-Century Glass House',
    tagline: 'Iconic mid-century modern residence with infinity edge pool overlooking LA skyline',
    description: 'Designed by renowned modernist architects, this home offers seamless indoor/outdoor living with expansive glass sliding doors opening to an infinity pool and fire pit terrace. Minutes from Sunset Strip.',
    price: 3290000,
    listingType: 'sale',
    propertyType: 'house',
    bedrooms: 3,
    bathrooms: 3.5,
    sqft: 3400,
    address: '2210 Mulholland Dr',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90046',
    location: { lat: 34.1220, lng: -118.3650 },
    images: [
      {
        id: 'img-401',
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Glass Pavilion & Pool View',
        category: 'exterior'
      },
      {
        id: 'img-402',
        url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Panoramic Lounge',
        category: 'living'
      },
      {
        id: 'img-403',
        url: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Minimalist Walnut Kitchen',
        category: 'kitchen'
      },
      {
        id: 'img-404',
        url: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Master Suite Terrace',
        category: 'bedroom'
      }
    ],
    amenities: ['Pool', 'Garage/Parking', 'Air Conditioning', 'Balcony', 'Fireplace', 'Garden', 'EV Charging', 'Security System'],
    agent: {
      id: 'agent-2',
      name: 'David Miller',
      role: 'Landlord',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=250&q=80',
      phone: '+1 (305) 551-9022',
      email: 'david@urbanliving.com',
      rating: 4.8,
      reviewsCount: 28,
      verified: true
    },
    yearBuilt: 2019,
    pricePeriod: 'total',
    status: 'available',
    featured: true,
    viewsCount: 3400,
    createdAt: '2026-08-02'
  },
  {
    id: 'prop-105',
    title: 'Austin Lakefront Smart Villa',
    tagline: 'Eco-friendly luxury estate with solar power and deepwater dock',
    description: 'Set along Lake Austin, this energy-efficient architectural marvel features geothermal heating, integrated Tesla Powerwalls, custom teak decking, outdoor kitchen, and private boat launch.',
    price: 3600000,
    listingType: 'sale',
    propertyType: 'villa',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4500,
    address: '3804 Lake Austin Blvd',
    city: 'Austin',
    state: 'TX',
    zipCode: '78703',
    location: { lat: 30.2910, lng: -97.7850 },
    images: [
      {
        id: 'img-501',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Lake Frontage & Patio',
        category: 'exterior'
      },
      {
        id: 'img-502',
        url: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Double-Height Living Room',
        category: 'living'
      },
      {
        id: 'img-503',
        url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Custom Kitchen',
        category: 'kitchen'
      }
    ],
    amenities: ['Pool', 'Garage/Parking', 'Air Conditioning', 'Waterfront', 'Garden', 'Solar Panels', 'EV Charging', 'Fireplace'],
    agent: {
      id: 'agent-3',
      name: 'Elena Rostova',
      role: 'Agent',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80',
      phone: '+1 (512) 440-1288',
      email: 'elena@austinhomes.com',
      agencyName: 'Austin Prime Properties',
      rating: 5.0,
      reviewsCount: 54,
      verified: true
    },
    yearBuilt: 2024,
    pricePeriod: 'total',
    status: 'available',
    featured: false,
    viewsCount: 1120,
    createdAt: '2026-08-10'
  },
  {
    id: 'prop-106',
    title: 'Downtown Executive Loft & Office Space',
    tagline: 'Sleek live-work space in vibrant cultural district',
    description: 'Perfect for creative executives or startups. Features open floorplan, high-speed fiber wiring, polished concrete floors, floor-to-ceiling windows, and private parking bay.',
    price: 3400,
    listingType: 'rent',
    propertyType: 'studio',
    bedrooms: 1,
    bathrooms: 1.5,
    sqft: 1200,
    address: '401 Michigan Ave, Suite 12',
    city: 'Chicago',
    state: 'IL',
    zipCode: '60611',
    location: { lat: 41.8900, lng: -87.6240 },
    images: [
      {
        id: 'img-601',
        url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Main Studio & Office Workspace',
        category: 'living'
      },
      {
        id: 'img-602',
        url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        angleName: 'Sleek Kitchenette',
        category: 'kitchen'
      }
    ],
    amenities: ['Air Conditioning', 'Gym', 'Garage/Parking', 'Elevator', 'Security System', 'Pet Friendly'],
    agent: {
      id: 'agent-1',
      name: 'Sarah Jenkins',
      role: 'Agent',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
      phone: '+1 (305) 892-4100',
      email: 's.jenkins@premierrealty.com',
      agencyName: 'Premier Coastal Realty',
      rating: 4.9,
      reviewsCount: 42,
      verified: true
    },
    yearBuilt: 2021,
    pricePeriod: 'month',
    status: 'available',
    featured: false,
    viewsCount: 850,
    createdAt: '2026-08-09'
  }
];

export const MOCK_USERS: User[] = [
  {
    id: 'user-buyer-1',
    name: 'Alex Rivera',
    email: 'alex.rivera@example.com',
    role: 'buyer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    phone: '+1 (555) 234-5678',
    bio: 'Software engineer seeking a 2-4 bed home or luxury rental apartment with pool and EV charger in Miami or LA.',
    preferences: {
      alertEmails: true,
      pushNotifications: true,
      currency: 'USD',
      language: 'en'
    }
  },
  {
    id: 'agent-1',
    name: 'Sarah Jenkins',
    email: 's.jenkins@premierrealty.com',
    role: 'agent',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    phone: '+1 (305) 892-4100',
    bio: 'Licensed Senior Real Estate Specialist with 12+ years expertise in Miami & New York luxury residential properties.',
    agencyName: 'Premier Coastal Realty',
    verifiedBadge: true,
    preferences: {
      alertEmails: true,
      pushNotifications: true,
      currency: 'USD',
      language: 'en'
    }
  },
  {
    id: 'agent-2',
    name: 'David Miller',
    email: 'david@urbanliving.com',
    role: 'landlord',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=250&q=80',
    phone: '+1 (305) 551-9022',
    bio: 'Property Owner & Landlord managing high-end single family homes and boutique luxury apartments across Florida & California.',
    agencyName: 'Urban Living Real Estate',
    verifiedBadge: true,
    preferences: {
      alertEmails: true,
      pushNotifications: true,
      currency: 'USD',
      language: 'en'
    }
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    propertyId: 'prop-101',
    propertyTitle: 'The Skyview Penthouse & Sky Garden',
    propertyPrice: 12500,
    propertyListingType: 'rent',
    propertyImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=250&q=80',
    participantId: 'agent-1',
    participantName: 'Sarah Jenkins',
    participantAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    participantRole: 'Agent',
    unreadCount: 1,
    lastMessage: 'Hi Alex! The penthouse is available for viewings this Saturday at 2 PM. Would that work for you?',
    lastMessageTime: '10:14 AM'
  },
  {
    id: 'conv-2',
    propertyId: 'prop-102',
    propertyTitle: 'Modern Waterfront Villa with Private Dock',
    propertyPrice: 4850000,
    propertyListingType: 'sale',
    propertyImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=250&q=80',
    participantId: 'agent-2',
    participantName: 'David Miller',
    participantAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=250&q=80',
    participantRole: 'Landlord',
    unreadCount: 0,
    lastMessage: 'Thank you for your interest! The private dock depth is 8.5ft at low tide.',
    lastMessageTime: 'Yesterday'
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    conversationId: 'conv-1',
    senderId: 'user-buyer-1',
    senderName: 'Alex Rivera',
    senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    receiverId: 'agent-1',
    propertyId: 'prop-101',
    text: 'Hello Sarah! I saw the Skyview Penthouse listing. Is it available for a 12-month lease starting next month?',
    timestamp: '09:45 AM',
    read: true
  },
  {
    id: 'msg-2',
    conversationId: 'conv-1',
    senderId: 'agent-1',
    senderName: 'Sarah Jenkins',
    senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    receiverId: 'user-buyer-1',
    propertyId: 'prop-101',
    text: 'Hi Alex! The penthouse is available for viewings this Saturday at 2 PM. Would that work for you?',
    timestamp: '10:14 AM',
    read: false
  }
];

export const INITIAL_BOOKINGS: ViewingBooking[] = [
  {
    id: 'book-101',
    propertyId: 'prop-101',
    propertyTitle: 'The Skyview Penthouse & Sky Garden',
    propertyImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=250&q=80',
    propertyAddress: '1421 S Miami Ave, Penthouse 48, Miami, FL',
    propertyPrice: 12500,
    propertyListingType: 'rent',
    agentId: 'agent-1',
    agentName: 'Sarah Jenkins',
    agentPhone: '+1 (305) 892-4100',
    agentEmail: 's.jenkins@premierrealty.com',
    userId: 'user-buyer-1',
    userName: 'Alex Rivera',
    userEmail: 'alex.rivera@example.com',
    userPhone: '+1 (555) 234-5678',
    date: '2026-08-16',
    timeSlot: '02:00 PM',
    tourType: 'in_person',
    status: 'confirmed',
    notes: 'Interested in discussing move-in date and parking spaces.',
    createdAt: '2026-08-11'
  }
];

export const INITIAL_SAVED_SEARCHES: SavedSearch[] = [
  {
    id: 'search-1',
    name: 'Miami Luxury Rentals with Pool',
    criteria: {
      searchQuery: 'Miami',
      listingType: 'rent',
      minPrice: 3000,
      maxPrice: 15000,
      propertyTypes: ['apartment', 'villa', 'house'],
      minBeds: 2,
      minBaths: 2,
      minSqft: 1500,
      amenities: ['Pool', 'Air Conditioning', 'EV Charging'],
      city: 'Miami'
    },
    emailAlerts: true,
    pushAlerts: true,
    lastMatchedCount: 2,
    createdAt: '2026-08-01'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Viewing Confirmed',
    body: 'Sarah Jenkins confirmed your viewing for Skyview Penthouse on Aug 16 at 2:00 PM.',
    time: '1 hour ago',
    type: 'viewing',
    read: false,
    propertyId: 'prop-101'
  },
  {
    id: 'notif-2',
    title: 'New Matching Listing Alert!',
    body: 'New 4-bed Villa listed in Miami Beach matching your saved search criteria.',
    time: 'Yesterday',
    type: 'listing_alert',
    read: true,
    propertyId: 'prop-102'
  }
];
