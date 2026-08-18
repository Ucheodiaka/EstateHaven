import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Property,
  User,
  Conversation,
  Message,
  ViewingBooking,
  SavedSearch,
  SearchCriteria,
  AppNotification,
  ViewMode,
  PropertyType,
  ListingType,
  RecentViewItem,
  RecentInteractionType,
  AppView,
  UserDashboardTab,
  AdminPanelTab,
  AgentCredential,
  UserRole
} from '../types';
import {
  INITIAL_PROPERTIES,
  MOCK_USERS,
  INITIAL_CONVERSATIONS,
  INITIAL_MESSAGES,
  INITIAL_BOOKINGS,
  INITIAL_SAVED_SEARCHES,
  INITIAL_NOTIFICATIONS,
  INITIAL_AGENT_CREDENTIALS
} from '../data/mockData';
import { Language, translations, TranslationDictionary } from '../lib/translations';

interface AppContextType {
  currentAppView: AppView;
  setCurrentAppView: (view: AppView) => void;
  userDashboardTab: UserDashboardTab;
  setUserDashboardTab: (tab: UserDashboardTab) => void;
  adminPanelTab: AdminPanelTab;
  setAdminPanelTab: (tab: AdminPanelTab) => void;
  navigateTo: (view: AppView, subTab?: string) => void;
  properties: Property[];
  filteredProperties: Property[];
  searchCriteria: SearchCriteria;
  setSearchCriteria: React.Dispatch<React.SetStateAction<SearchCriteria>>;
  currentUser: User;
  allUsers: User[];
  switchUser: (userId: string) => void;
  isUserLoggedIn: boolean;
  loginUser: (userIdOrEmail: string) => boolean;
  logoutUser: () => void;
  registerUser: (userData: Partial<User> & { password?: string }) => User;
  loginWithCredentials: (email: string, password?: string) => { success: boolean; message: string; user?: User };
  loginWithGoogle: (customAccount?: { email: string; name: string; avatar?: string; role?: UserRole }) => void;
  isAdmin: boolean;
  canAccessAdmin: boolean;
  isAdminLoggedIn: boolean;
  adminUser: User;
  loginAdmin: (passcodeOrEmail?: string) => boolean;
  logoutAdmin: () => void;
  handleSmartEmailLogin: (email: string, password?: string, preferredRole?: UserRole) => { success: boolean; role: 'admin' | 'user'; message: string };
  isEmailAdmin: (email: string) => boolean;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  favorites: string[];
  toggleFavorite: (propertyId: string) => void;
  savedSearches: SavedSearch[];
  saveSearch: (name: string) => void;
  deleteSavedSearch: (id: string) => void;
  toggleSearchAlerts: (id: string, type: 'email' | 'push') => void;
  simulateNewPropertyAlert: (savedSearchId?: string) => void;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  conversations: Conversation[];
  messages: Message[];
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  sendMessage: (conversationId: string, text: string) => void;
  startNewConversation: (property: Property, text: string) => string;
  simulateAgentReply: (conversationId: string) => void;
  bookings: ViewingBooking[];
  addBooking: (bookingData: Omit<ViewingBooking, 'id' | 'createdAt' | 'status'>) => void;
  cancelBooking: (bookingId: string) => void;
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  selectedProperty: Property | null;
  openPropertyDetail: (property: Property) => void;
  closePropertyDetail: () => void;
  activeModal: 'none' | 'detail' | 'post_property' | 'saved_searches' | 'calendar' | 'messages' | 'profile' | 'advanced_filters' | 'notification_drawer' | 'recent_views' | 'admin_approvals' | 'auth_login';
  setActiveModal: (modal: 'none' | 'detail' | 'post_property' | 'saved_searches' | 'calendar' | 'messages' | 'profile' | 'advanced_filters' | 'notification_drawer' | 'recent_views' | 'admin_approvals' | 'auth_login') => void;
  recentViews: RecentViewItem[];
  recentProperties: Property[];
  recordRecentView: (property: Property, interactionType?: RecentInteractionType) => void;
  removeRecentView: (propertyId: string) => void;
  clearRecentViews: () => void;
  addProperty: (propertyData: Omit<Property, 'id' | 'createdAt' | 'viewsCount'>) => Property;
  approveProperty: (propertyId: string, notes?: string) => void;
  rejectProperty: (propertyId: string, reason: string) => void;
  verifyPropertyDocument: (propertyId: string, documentId: string, verified: boolean) => void;
  requestDocumentRevision: (propertyId: string, note: string) => void;
  pendingApprovalsCount: number;
  simulatePendingListingSubmission: () => void;
  agentCredentials: AgentCredential[];
  submitAgentCredential: (data: Omit<AgentCredential, 'id' | 'submittedAt' | 'status'>) => void;
  approveAgentCredential: (credentialId: string, notes?: string) => void;
  rejectAgentCredential: (credentialId: string, reason: string) => void;
  grantAgentVerifiedBadge: (userId: string, badgeNumber?: string) => void;
  revokeAgentVerifiedBadge: (userId: string, reason?: string) => void;
  simulateAgentCredentialSubmission: () => void;
  pendingCredentialsCount: number;
  toastMessage: { id: string; title: string; message: string; type?: 'info' | 'success' | 'alert' } | null;
  showToast: (title: string, message: string, type?: 'info' | 'success' | 'alert') => void;
  clearToast: () => void;
  resetFilters: () => void;
}

const DEFAULT_CRITERIA: SearchCriteria = {
  searchQuery: '',
  listingType: 'all',
  minPrice: 0,
  maxPrice: 10000000,
  propertyTypes: [],
  minBeds: 0,
  minBaths: 0,
  minSqft: 0,
  amenities: [],
  city: ''
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & Page State
  const [currentAppView, setCurrentAppView] = useState<AppView>(() => {
    const saved = localStorage.getItem('eh_current_app_view');
    return (saved as AppView) || 'landing';
  });
  const [userDashboardTab, setUserDashboardTab] = useState<UserDashboardTab>(() => {
    const saved = localStorage.getItem('eh_user_dashboard_tab');
    return (saved as UserDashboardTab) || 'overview';
  });
  const [adminPanelTab, setAdminPanelTab] = useState<AdminPanelTab>(() => {
    const saved = localStorage.getItem('eh_admin_panel_tab');
    return (saved as AdminPanelTab) || 'analytics';
  });

  const navigateTo = (view: AppView, subTab?: string) => {
    setCurrentAppView(view);
    localStorage.setItem('eh_current_app_view', view);
    if (view === 'user_dashboard' && subTab) {
      setUserDashboardTab(subTab as UserDashboardTab);
      localStorage.setItem('eh_user_dashboard_tab', subTab);
    } else if (view === 'admin_panel' && subTab) {
      setAdminPanelTab(subTab as AdminPanelTab);
      localStorage.setItem('eh_admin_panel_tab', subTab);
    }
    // Close any overlay modals when switching primary page view
    setActiveModal('none');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Local storage initialization helpers
  const [properties, setProperties] = useState<Property[]>(() => {
    const saved = localStorage.getItem('eh_properties');
    return saved ? JSON.parse(saved) : INITIAL_PROPERTIES;
  });

  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>(DEFAULT_CRITERIA);
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('eh_all_users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });

  const [agentCredentials, setAgentCredentials] = useState<AgentCredential[]>(() => {
    const saved = localStorage.getItem('eh_agent_credentials');
    return saved ? JSON.parse(saved) : INITIAL_AGENT_CREDENTIALS;
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    const savedId = localStorage.getItem('eh_current_user_id');
    const savedUsers = localStorage.getItem('eh_all_users');
    let usersList = MOCK_USERS;
    if (savedUsers) {
      try {
        usersList = JSON.parse(savedUsers);
      } catch (e) {
        console.error(e);
      }
    }
    if (savedId) {
      const found = usersList.find(u => u.id === savedId);
      if (found) return found;
    }
    // Default user to non-admin (e.g. Alex Rivera or first resident)
    return usersList.find(u => u.role !== 'admin') || usersList[1] || usersList[0];
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem('eh_admin_logged_in');
    return saved !== 'false';
  });

  const [isUserLoggedIn, setIsUserLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem('eh_user_logged_in');
    return saved !== 'false';
  });
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('eh_favorites');
    return saved ? JSON.parse(saved) : ['prop-101', 'prop-102'];
  });

  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>(() => {
    const saved = localStorage.getItem('eh_saved_searches');
    return saved ? JSON.parse(saved) : INITIAL_SAVED_SEARCHES;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('eh_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('eh_conversations');
    return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('eh_messages');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [bookings, setBookings] = useState<ViewingBooking[]>(() => {
    const saved = localStorage.getItem('eh_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('eh_theme') !== 'light';
  });

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [activeModal, setActiveModal] = useState<'none' | 'detail' | 'post_property' | 'saved_searches' | 'calendar' | 'messages' | 'profile' | 'advanced_filters' | 'notification_drawer' | 'recent_views' | 'admin_approvals'>('none');
  const [activeConversationId, setActiveConversationId] = useState<string | null>('conv-1');

  const [recentViews, setRecentViews] = useState<RecentViewItem[]>(() => {
    const saved = localStorage.getItem('eh_recent_views');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse cached recent views", e);
      }
    }
    // Seed with top 3 initial properties if fresh session
    const now = Date.now();
    return INITIAL_PROPERTIES.slice(0, 3).map((prop, index) => ({
      propertyId: prop.id,
      viewedAt: new Date(now - index * 1000 * 60 * 15).toISOString(),
      viewedTimestamp: now - index * 1000 * 60 * 15,
      interactions: {
        viewCount: 2 - index + 1,
        openedDetail: true,
        viewed3DTour: index === 0,
        calculatedMortgage: index === 1
      },
      propertySnapshot: prop
    }));
  });

  const [toastMessage, setToastMessage] = useState<{ id: string; title: string; message: string; type?: 'info' | 'success' | 'alert' } | null>(null);

  // Sync dark mode class with DOM html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('eh_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('eh_theme', 'light');
    }
  }, [isDarkMode]);

  // Persist properties, favorites, savedSearches, bookings to localStorage
  useEffect(() => {
    localStorage.setItem('eh_properties', JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem('eh_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('eh_saved_searches', JSON.stringify(savedSearches));
  }, [savedSearches]);

  useEffect(() => {
    localStorage.setItem('eh_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('eh_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('eh_recent_views', JSON.stringify(recentViews));
  }, [recentViews]);

  useEffect(() => {
    localStorage.setItem('eh_conversations', JSON.stringify(conversations));
    localStorage.setItem('eh_messages', JSON.stringify(messages));
  }, [conversations, messages]);

  useEffect(() => {
    localStorage.setItem('eh_all_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem('eh_agent_credentials', JSON.stringify(agentCredentials));
  }, [agentCredentials]);

  // Persist navigation and auth flags
  useEffect(() => {
    localStorage.setItem('eh_current_app_view', currentAppView);
  }, [currentAppView]);

  useEffect(() => {
    localStorage.setItem('eh_user_dashboard_tab', userDashboardTab);
  }, [userDashboardTab]);

  useEffect(() => {
    localStorage.setItem('eh_admin_panel_tab', adminPanelTab);
  }, [adminPanelTab]);

  useEffect(() => {
    localStorage.setItem('eh_all_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem('eh_user_logged_in', isUserLoggedIn ? 'true' : 'false');
  }, [isUserLoggedIn]);

  useEffect(() => {
    localStorage.setItem('eh_admin_logged_in', isAdminLoggedIn ? 'true' : 'false');
  }, [isAdminLoggedIn]);

  useEffect(() => {
    if (currentUser?.id) {
      localStorage.setItem('eh_current_user_id', currentUser.id);
    }
  }, [currentUser]);

  const showToast = (title: string, message: string, type: 'info' | 'success' | 'alert' = 'info') => {
    setToastMessage({ id: Date.now().toString(), title, message, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  const clearToast = () => setToastMessage(null);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  const setLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    setCurrentUser(prev => ({
      ...prev,
      preferences: { ...prev.preferences, language: lang }
    }));
  };

  const t = useMemo(() => translations[currentLanguage] || translations.en, [currentLanguage]);

  // Search & Filter Logic
  const filteredProperties = useMemo(() => {
    return properties.filter(prop => {
      // 1. Text Query (City, Title, Address, Description, Zip)
      if (searchCriteria.searchQuery.trim()) {
        const query = searchCriteria.searchQuery.toLowerCase();
        const matchesQuery = 
          prop.title.toLowerCase().includes(query) ||
          prop.city.toLowerCase().includes(query) ||
          prop.address.toLowerCase().includes(query) ||
          prop.description.toLowerCase().includes(query) ||
          prop.zipCode.includes(query);
        if (!matchesQuery) return false;
      }

      // 2. Listing Type (Rent vs Sale)
      if (searchCriteria.listingType !== 'all') {
        if (prop.listingType !== searchCriteria.listingType) return false;
      }

      // 3. Price Range
      if (prop.price < searchCriteria.minPrice || prop.price > searchCriteria.maxPrice) {
        return false;
      }

      // 4. Property Types
      if (searchCriteria.propertyTypes.length > 0) {
        if (!searchCriteria.propertyTypes.includes(prop.propertyType)) return false;
      }

      // 5. Bedrooms
      if (searchCriteria.minBeds > 0 && prop.bedrooms < searchCriteria.minBeds) {
        return false;
      }

      // 6. Bathrooms
      if (searchCriteria.minBaths > 0 && prop.bathrooms < searchCriteria.minBaths) {
        return false;
      }

      // 7. Sqft
      if (searchCriteria.minSqft > 0 && prop.sqft < searchCriteria.minSqft) {
        return false;
      }

      // 8. Amenities (Must match all selected)
      if (searchCriteria.amenities.length > 0) {
        const hasAllAmenities = searchCriteria.amenities.every(amenity => 
          prop.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      // 9. City filter
      if (searchCriteria.city && prop.city.toLowerCase() !== searchCriteria.city.toLowerCase()) {
        return false;
      }

      // 10. Public Marketplace Approval Status
      // General public and standard search only displays approved properties (or legacy properties without approvalStatus)
      if (prop.approvalStatus && prop.approvalStatus !== 'approved') {
        return false;
      }

      return true;
    });
  }, [properties, searchCriteria]);

  const resetFilters = () => setSearchCriteria(DEFAULT_CRITERIA);

  const toggleFavorite = (propertyId: string) => {
    setFavorites(prev => {
      const isFav = prev.includes(propertyId);
      const next = isFav ? prev.filter(id => id !== propertyId) : [...prev, propertyId];
      if (!isFav) {
        showToast("Added to Favorites", "Saved to your profile favorites list.", "success");
      }
      return next;
    });
  };

  const recordRecentView = (property: Property, interactionType: RecentInteractionType = 'detail') => {
    setRecentViews(prev => {
      const now = new Date();
      const existingIdx = prev.findIndex(item => item.propertyId === property.id);
      
      let updatedItem: RecentViewItem;
      if (existingIdx !== -1) {
        const existing = prev[existingIdx];
        const newInteractions = { ...existing.interactions };
        newInteractions.viewCount = (newInteractions.viewCount || 1) + 1;
        if (interactionType === 'detail') newInteractions.openedDetail = true;
        if (interactionType === '3dtour') newInteractions.viewed3DTour = true;
        if (interactionType === 'mortgage') newInteractions.calculatedMortgage = true;
        if (interactionType === 'inquiry') newInteractions.contactedAgent = true;
        if (interactionType === 'booking') newInteractions.scheduledTour = true;
        if (interactionType === 'share') newInteractions.shared = true;

        updatedItem = {
          propertyId: property.id,
          viewedAt: now.toISOString(),
          viewedTimestamp: now.getTime(),
          interactions: newInteractions,
          propertySnapshot: { ...property, viewsCount: (property.viewsCount || 0) + 1 }
        };
        const filtered = prev.filter(item => item.propertyId !== property.id);
        return [updatedItem, ...filtered].slice(0, 25);
      } else {
        const interactions = {
          viewCount: 1,
          openedDetail: interactionType === 'detail',
          viewed3DTour: interactionType === '3dtour',
          calculatedMortgage: interactionType === 'mortgage',
          contactedAgent: interactionType === 'inquiry',
          scheduledTour: interactionType === 'booking',
          shared: interactionType === 'share'
        };
        updatedItem = {
          propertyId: property.id,
          viewedAt: now.toISOString(),
          viewedTimestamp: now.getTime(),
          interactions,
          propertySnapshot: property
        };
        return [updatedItem, ...prev].slice(0, 25);
      }
    });
  };

  const removeRecentView = (propertyId: string) => {
    setRecentViews(prev => prev.filter(item => item.propertyId !== propertyId));
    showToast("Removed from History", "Property removed from your offline cache and recent views.", "info");
  };

  const clearRecentViews = () => {
    setRecentViews([]);
    showToast("Cache Cleared", "Your recently viewed properties cache has been reset.", "info");
  };

  // Derive recentProperties: list of latest Property objects from recentViews
  const recentProperties = useMemo(() => {
    return recentViews.map(rv => {
      const liveProperty = properties.find(p => p.id === rv.propertyId);
      return liveProperty || rv.propertySnapshot;
    });
  }, [recentViews, properties]);

  const openPropertyDetail = (property: Property) => {
    setSelectedProperty(property);
    setActiveModal('detail');
    recordRecentView(property, 'detail');
    // Increment view count
    setProperties(prev => prev.map(p => p.id === property.id ? { ...p, viewsCount: p.viewsCount + 1 } : p));
  };

  const closePropertyDetail = () => {
    setSelectedProperty(null);
    if (activeModal === 'detail') setActiveModal('none');
  };

  const addProperty = (propertyData: Omit<Property, 'id' | 'createdAt' | 'viewsCount'>): Property => {
    const isAutoApproved = currentUser.role === 'admin';
    const newProp: Property = {
      ...propertyData,
      id: `prop-${Date.now()}`,
      viewsCount: 1,
      approvalStatus: isAutoApproved ? 'approved' : 'pending_review',
      submittedBy: {
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        role: currentUser.role,
        submittedAt: new Date().toISOString()
      },
      createdAt: new Date().toISOString().split('T')[0]
    };
    setProperties(prev => [newProp, ...prev]);

    if (isAutoApproved) {
      showToast("Listing Published", `"${newProp.title}" is now live on the public marketplace!`, "success");
    } else {
      showToast(
        "Submitted for Verification",
        `"${newProp.title}" is now in the Admin Verification queue. Compliance officers will inspect documents & room photos.`,
        "info"
      );

      // Notification for admin review queue
      const adminNotif: AppNotification = {
        id: `notif-${Date.now()}`,
        title: "New Listing Awaiting Approval",
        body: `${currentUser.name} submitted "${newProp.title}" for legal & visual compliance check.`,
        time: "Just now",
        type: "listing_alert",
        read: false,
        propertyId: newProp.id
      };
      setNotifications(prev => [adminNotif, ...prev]);
    }
    return newProp;
  };

  const approveProperty = (propertyId: string, notes?: string) => {
    setProperties(prev => prev.map(p => {
      if (p.id === propertyId) {
        return {
          ...p,
          approvalStatus: 'approved',
          approvalNotes: notes || 'Verified: All legal documents & multi-angle imagery meet platform quality guidelines.',
          reviewedBy: `${currentUser.name} (Admin)`,
          reviewedAt: new Date().toISOString()
        };
      }
      return p;
    }));

    const target = properties.find(p => p.id === propertyId);
    showToast("Listing Approved & Live", `"${target?.title || 'Listing'}" is now live on the public marketplace and map.`, "success");

    const approvalNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: "Listing Approved & Verified ✓",
      body: `"${target?.title || 'Your property'}" has passed all compliance verifications and is published!`,
      time: "Just now",
      type: "system",
      read: false,
      propertyId
    };
    setNotifications(prev => [approvalNotif, ...prev]);
  };

  const rejectProperty = (propertyId: string, reason: string) => {
    setProperties(prev => prev.map(p => {
      if (p.id === propertyId) {
        return {
          ...p,
          approvalStatus: 'rejected',
          rejectionReason: reason,
          reviewedBy: `${currentUser.name} (Admin)`,
          reviewedAt: new Date().toISOString()
        };
      }
      return p;
    }));

    const target = properties.find(p => p.id === propertyId);
    showToast("Listing Rejected", "Rejection notice and specific feedback sent to submitter.", "alert");

    const rejectNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: "Listing Requires Correction",
      body: `"${target?.title || 'Your property'}" requires correction: ${reason}`,
      time: "Just now",
      type: "system",
      read: false,
      propertyId
    };
    setNotifications(prev => [rejectNotif, ...prev]);
  };

  const verifyPropertyDocument = (propertyId: string, documentId: string, verified: boolean) => {
    setProperties(prev => prev.map(p => {
      if (p.id === propertyId && p.documents) {
        const updatedDocs = p.documents.map(d => {
          if (d.id === documentId) {
            return {
              ...d,
              verified,
              verifiedBy: verified ? `${currentUser.name} (Admin)` : undefined,
              verifiedAt: verified ? new Date().toISOString() : undefined
            };
          }
          return d;
        });
        return { ...p, documents: updatedDocs };
      }
      return p;
    }));
    showToast(
      verified ? "Document Verified ✓" : "Verification Reset",
      verified ? "Document certified by Compliance Administrator." : "Document marked pending review.",
      "info"
    );
  };

  const requestDocumentRevision = (propertyId: string, note: string) => {
    const target = properties.find(p => p.id === propertyId);
    const revNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: "Document Revision Requested",
      body: `Compliance officer requested updates on "${target?.title || 'Listing'}": ${note}`,
      time: "Just now",
      type: "system",
      read: false,
      propertyId
    };
    setNotifications(prev => [revNotif, ...prev]);
    showToast("Revision Request Sent", `Sent correction request to ${target?.submittedBy?.userName || 'the agent'}.`, "success");
  };

  const pendingApprovalsCount = useMemo(() => {
    return properties.filter(p => p.approvalStatus === 'pending_review').length;
  }, [properties]);

  const simulatePendingListingSubmission = () => {
    const timestamp = Date.now();
    const sampleNewProp: Property = {
      id: `prop-pending-${timestamp}`,
      title: `Victoria Island Skyline Luxury Penthouse #${Math.floor(Math.random() * 80 + 10)}`,
      tagline: 'Designer contemporary residence with private elevator and ocean horizon view',
      description: 'Newly finished modern detached duplex in prime Victoria Island with state-of-the-art Italian fittings, rooftop lounge, infinity pool, 24-hour solar backup, and imported security doors.',
      price: 165000000,
      listingType: 'sale',
      propertyType: 'apartment',
      bedrooms: 4,
      bathrooms: 4.5,
      sqft: 4200,
      address: 'Plot 18, Ozumba Mbadiwe Ave, Victoria Island',
      city: 'Lagos',
      state: 'Lagos State',
      zipCode: '101241',
      location: { lat: 6.4281, lng: 3.4219 },
      images: [
        {
          id: `sim-img-1-${timestamp}`,
          url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          angleName: 'Front Facade & Landscaped Driveway',
          category: 'exterior'
        },
        {
          id: `sim-img-2-${timestamp}`,
          url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
          angleName: 'Italian Minimalist Kitchen',
          category: 'kitchen'
        },
        {
          id: `sim-img-3-${timestamp}`,
          url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
          angleName: 'Primary Master Suite',
          category: 'bedroom'
        }
      ],
      amenities: ['Pool', 'Waterfront', 'Air Conditioning', 'Security System', 'Garage/Parking', 'Balcony'],
      agent: {
        id: 'agent-1',
        name: 'Sarah Jenkins',
        role: 'Agent',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
        phone: '+234 (1) 892-4100',
        email: 's.jenkins@premierrealty.com',
        agencyName: 'Premier Coastal Realty',
        rating: 4.9,
        reviewsCount: 42,
        verified: true
      },
      yearBuilt: 2025,
      pricePeriod: 'total',
      status: 'available',
      approvalStatus: 'pending_review',
      submittedBy: {
        userId: 'agent-1',
        userName: 'Sarah Jenkins',
        userEmail: 's.jenkins@premierrealty.com',
        role: 'agent',
        submittedAt: new Date().toISOString()
      },
      documents: [
        {
          id: `doc-cofo-${timestamp}`,
          name: 'Governor’s Consent & Registered Title No. 92/92/2024',
          type: 'c_of_o',
          fileSize: '3.8 MB',
          uploadedAt: new Date().toISOString().split('T')[0],
          verified: false,
          notes: 'Stamped by Lagos State Land Registry.'
        },
        {
          id: `doc-survey-${timestamp}`,
          name: 'Registered Survey Plan No. SUR/VI/2024/402',
          type: 'survey_plan',
          fileSize: '2.4 MB',
          uploadedAt: new Date().toISOString().split('T')[0],
          verified: false,
          notes: 'Coordinated GPS beacons verified by NIS surveyor.'
        },
        {
          id: `doc-id-${timestamp}`,
          name: 'Vendor National ID & Legal Deed Mandate',
          type: 'owner_id',
          fileSize: '1.1 MB',
          uploadedAt: new Date().toISOString().split('T')[0],
          verified: false,
          notes: 'Government verified ID of registered property owner.'
        }
      ],
      featured: false,
      viewsCount: 1,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setProperties(prev => [sampleNewProp, ...prev]);
    showToast("New Listing Submitted to Queue", `"${sampleNewProp.title}" was submitted by Sarah Jenkins and is awaiting admin verification.`, "info");
  };

  // Agent Credentials & Verified Badge System
  const pendingCredentialsCount = useMemo(() => {
    return agentCredentials.filter(c => c.status === 'pending').length;
  }, [agentCredentials]);

  const grantAgentVerifiedBadge = (userId: string, badgeNumber?: string) => {
    const assignedBadgeNo = badgeNumber || `LASRERA-GLD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const verifiedTimestamp = new Date().toISOString();

    setAllUsers(prev => prev.map(u => {
      if (u.id === userId) {
        return {
          ...u,
          verifiedBadge: true,
          badgeNumber: assignedBadgeNo,
          agentVerificationStatus: 'verified',
          verifiedAt: verifiedTimestamp,
          verifiedBy: `${currentUser.name} (Admin Compliance Officer)`
        };
      }
      return u;
    }));

    if (currentUser.id === userId) {
      setCurrentUser(prev => ({
        ...prev,
        verifiedBadge: true,
        badgeNumber: assignedBadgeNo,
        agentVerificationStatus: 'verified',
        verifiedAt: verifiedTimestamp,
        verifiedBy: `${currentUser.name} (Admin Compliance Officer)`
      }));
    }

    // Update agent's properties so listings display the Gold Shield badge
    setProperties(prev => prev.map(p => {
      if (p.agent && (p.agent.id === userId || p.submittedBy?.userId === userId)) {
        return {
          ...p,
          agent: {
            ...p.agent,
            verified: true,
            verifiedBadge: true,
            badgeNumber: assignedBadgeNo
          }
        };
      }
      return p;
    }));

    const targetUser = allUsers.find(u => u.id === userId);
    showToast(
      "Gold Shield Badge Granted! 🛡️",
      `${targetUser?.name || 'Agent'} is now certified with official Gold Shield verification (${assignedBadgeNo}).`,
      "success"
    );

    const userNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: "🛡️ Gold Shield Verified Agent Badge Awarded!",
      body: `Congratulations! Your professional credentials have been certified. The Gold Shield badge is now active on all your property listings. (Badge #${assignedBadgeNo})`,
      time: "Just now",
      type: "agent_verification",
      read: false
    };
    setNotifications(prev => [userNotif, ...prev]);
  };

  const revokeAgentVerifiedBadge = (userId: string, reason?: string) => {
    setAllUsers(prev => prev.map(u => {
      if (u.id === userId) {
        return {
          ...u,
          verifiedBadge: false,
          agentVerificationStatus: 'unverified'
        };
      }
      return u;
    }));

    if (currentUser.id === userId) {
      setCurrentUser(prev => ({
        ...prev,
        verifiedBadge: false,
        agentVerificationStatus: 'unverified'
      }));
    }

    // Update listings
    setProperties(prev => prev.map(p => {
      if (p.agent && (p.agent.id === userId || p.submittedBy?.userId === userId)) {
        return {
          ...p,
          agent: {
            ...p.agent,
            verifiedBadge: false
          }
        };
      }
      return p;
    }));

    const targetUser = allUsers.find(u => u.id === userId);
    showToast(
      "Verification Badge Revoked",
      `Gold Shield badge removed for ${targetUser?.name || 'Agent'}.`,
      "alert"
    );

    const userNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: "Agent Verification Status Updated",
      body: `Your verified agent status was revoked: ${reason || 'Credentials require re-submission or expired.'}`,
      time: "Just now",
      type: "agent_verification",
      read: false
    };
    setNotifications(prev => [userNotif, ...prev]);
  };

  const submitAgentCredential = (data: Omit<AgentCredential, 'id' | 'submittedAt' | 'status'>) => {
    const newCred: AgentCredential = {
      ...data,
      id: `cred-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    };

    setAgentCredentials(prev => [newCred, ...prev]);

    // Update user's verification status
    setAllUsers(prev => prev.map(u => {
      if (u.id === data.agentId) {
        return {
          ...u,
          agentVerificationStatus: u.verifiedBadge ? 'verified' : 'pending',
          lasreraRegNo: data.credentialType === 'lasrera_license' ? data.credentialNumber : u.lasreraRegNo,
          niesvRegNo: data.credentialType === 'niesv_membership' ? data.credentialNumber : u.niesvRegNo,
          credentialsCount: (u.credentialsCount || 0) + 1
        };
      }
      return u;
    }));

    if (currentUser.id === data.agentId) {
      setCurrentUser(prev => ({
        ...prev,
        agentVerificationStatus: prev.verifiedBadge ? 'verified' : 'pending',
        lasreraRegNo: data.credentialType === 'lasrera_license' ? data.credentialNumber : prev.lasreraRegNo,
        niesvRegNo: data.credentialType === 'niesv_membership' ? data.credentialNumber : prev.niesvRegNo,
        credentialsCount: (prev.credentialsCount || 0) + 1
      }));
    }

    showToast(
      "Credential Uploaded Successfully",
      `"${data.title}" submitted to Admin Compliance for professional verification.`,
      "success"
    );

    const adminNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: "New Agent Credential for Review",
      body: `${data.agentName} uploaded ${data.title} (${data.issuingBody || 'Authority'}) for Gold Shield validation.`,
      time: "Just now",
      type: "agent_verification",
      read: false
    };
    setNotifications(prev => [adminNotif, ...prev]);
  };

  const approveAgentCredential = (credentialId: string, notes?: string) => {
    const cred = agentCredentials.find(c => c.id === credentialId);
    if (!cred) return;

    const reviewedTimestamp = new Date().toISOString();
    const adminReviewer = `${currentUser.name} (Admin Compliance)`;

    setAgentCredentials(prev => prev.map(c => {
      if (c.id === credentialId) {
        return {
          ...c,
          status: 'verified',
          reviewedAt: reviewedTimestamp,
          reviewedBy: adminReviewer,
          notes: notes || 'Verified against regulatory database.'
        };
      }
      return c;
    }));

    // Grant badge automatically
    grantAgentVerifiedBadge(cred.agentId, cred.credentialNumber ? `LASRERA-${cred.credentialNumber}` : undefined);

    showToast(
      "Credential Approved ✓",
      `Validated ${cred.title} for ${cred.agentName}. Gold Shield badge activated.`,
      "success"
    );
  };

  const rejectAgentCredential = (credentialId: string, reason: string) => {
    const cred = agentCredentials.find(c => c.id === credentialId);
    if (!cred) return;

    const reviewedTimestamp = new Date().toISOString();
    const adminReviewer = `${currentUser.name} (Admin Compliance)`;

    setAgentCredentials(prev => prev.map(c => {
      if (c.id === credentialId) {
        return {
          ...c,
          status: 'rejected',
          rejectionReason: reason,
          reviewedAt: reviewedTimestamp,
          reviewedBy: adminReviewer
        };
      }
      return c;
    }));

    showToast("Credential Rejected", `Sent revision notice to ${cred.agentName}: ${reason}`, "alert");

    const agentNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: "Credential Verification Requires Correction",
      body: `Your document "${cred.title}" was not verified: ${reason}`,
      time: "Just now",
      type: "agent_verification",
      read: false
    };
    setNotifications(prev => [agentNotif, ...prev]);
  };

  const simulateAgentCredentialSubmission = () => {
    const timestamp = Date.now();
    const sampleCred: AgentCredential = {
      id: `cred-sim-${timestamp}`,
      agentId: 'agent-1',
      agentName: 'Sarah Jenkins',
      agentEmail: 's.jenkins@premierrealty.com',
      agentAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
      credentialType: 'lasrera_license',
      title: 'Lagos State Real Estate Regulatory Authority (LASRERA) 2026 Practicing License',
      issuingBody: 'LASRERA (Lagos State Ministry of Housing)',
      credentialNumber: `LASRERA/AGT/2026/${Math.floor(1000 + Math.random() * 9000)}`,
      fileUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
      fileName: 'LASRERA_Practicing_License_2026_Official.pdf',
      fileSize: '2.8 MB',
      issueDate: '2026-01-10',
      expiryDate: '2027-01-10',
      submittedAt: new Date().toISOString(),
      status: 'pending',
      notes: 'Submitted for annual compliance renewal and Gold Shield badge endorsement.'
    };

    setAgentCredentials(prev => [sampleCred, ...prev]);
    showToast(
      "Simulated Agent Credential Submitted",
      `Sarah Jenkins uploaded "${sampleCred.title}" for admin verification.`,
      "info"
    );

    const adminNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: "New Agent Credential Uploaded",
      body: `Sarah Jenkins submitted LASRERA License #${sampleCred.credentialNumber} for Gold Shield review.`,
      time: "Just now",
      type: "agent_verification",
      read: false
    };
    setNotifications(prev => [adminNotif, ...prev]);
  };

  // Saved Searches
  const saveSearch = (name: string) => {
    const newSearch: SavedSearch = {
      id: `search-${Date.now()}`,
      name: name || `Search in ${searchCriteria.searchQuery || 'All Cities'}`,
      criteria: { ...searchCriteria },
      emailAlerts: true,
      pushAlerts: true,
      lastMatchedCount: filteredProperties.length,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setSavedSearches(prev => [newSearch, ...prev]);
    showToast("Search Saved", `Created alert search "${newSearch.name}" with ${filteredProperties.length} matching properties.`, "success");
  };

  const deleteSavedSearch = (id: string) => {
    setSavedSearches(prev => prev.filter(s => s.id !== id));
  };

  const toggleSearchAlerts = (id: string, type: 'email' | 'push') => {
    setSavedSearches(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          [type === 'email' ? 'emailAlerts' : 'pushAlerts']: !s[type === 'email' ? 'emailAlerts' : 'pushAlerts']
        };
      }
      return s;
    }));
  };

  // Simulate Push / Email Property Alert
  const simulateNewPropertyAlert = (savedSearchId?: string) => {
    const search = savedSearches.find(s => s.id === savedSearchId) || savedSearches[0];
    const city = search?.criteria.city || 'Miami Beach';
    const newAlertPropTitle = `New Listing: Modern 3-Bed Oceanview Villa in ${city}`;
    
    // Create new Notification
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: '🚨 New Property Alert!',
      body: `A new property matching your search "${search?.name || 'Saved Search'}" was just published at ₦4,500/mo.`,
      time: 'Just now',
      type: 'listing_alert',
      read: false,
      propertyId: properties[0]?.id
    };

    setNotifications(prev => [newNotif, ...prev]);
    showToast(
      "Instant Alert Simulation Triggered!",
      `Push Notification & Email sent for: "${newAlertPropTitle}"`,
      "alert"
    );
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => setNotifications([]);

  // Bookings
  const addBooking = (bookingData: Omit<ViewingBooking, 'id' | 'createdAt' | 'status'>) => {
    const newBooking: ViewingBooking = {
      ...bookingData,
      id: `book-${Date.now()}`,
      status: 'confirmed',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setBookings(prev => [newBooking, ...prev]);

    // Send automated chat message to agent as well
    startNewConversation(
      properties.find(p => p.id === bookingData.propertyId) || properties[0],
      `Hello! I just scheduled an ${bookingData.tourType === 'in_person' ? 'In-Person' : 'Virtual Video'} viewing for ${bookingData.date} at ${bookingData.timeSlot}. Looking forward to seeing the property!`
    );

    // Create Notification
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: 'Viewing Scheduled!',
      body: `Your ${bookingData.tourType === 'in_person' ? 'In-Person' : 'Virtual'} viewing for ${bookingData.propertyTitle} is confirmed for ${bookingData.date} at ${bookingData.timeSlot}.`,
      time: 'Just now',
      type: 'viewing',
      read: false,
      propertyId: bookingData.propertyId
    };
    setNotifications(prev => [newNotif, ...prev]);

    showToast("Viewing Confirmed!", `Scheduled viewing for ${bookingData.date} at ${bookingData.timeSlot}. Added to calendar.`, "success");
  };

  const cancelBooking = (bookingId: string) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
    showToast("Viewing Cancelled", "The appointment has been updated to cancelled.", "info");
  };

  // Messaging
  const sendMessage = (conversationId: string, text: string) => {
    if (!text.trim()) return;

    const conv = conversations.find(c => c.id === conversationId);
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      receiverId: conv?.participantId || 'agent-1',
      propertyId: conv?.propertyId,
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: true
    };

    setMessages(prev => [...prev, newMsg]);

    // Update conversation last message
    setConversations(prev => prev.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          lastMessage: text.trim(),
          lastMessageTime: 'Just now'
        };
      }
      return c;
    }));
  };

  const simulateAgentReply = (conversationId: string) => {
    const conv = conversations.find(c => c.id === conversationId);
    if (!conv) return;

    const replies = [
      `Thanks for reaching out! I'd be glad to arrange a viewing for ${conv.propertyTitle}. Does this weekend work for you?`,
      `Hello ${currentUser.name}! Yes, this property is currently active. Would you like me to send you the full floorplan and virtual tour link?`,
      `Hi! We are hosting an open house for this listing tomorrow between 1 PM and 4 PM. Feel free to stop by!`,
      `Thank you for your interest! Parking and storage units are included with this property.`
    ];

    const replyText = replies[Math.floor(Math.random() * replies.length)];

    setTimeout(() => {
      const replyMsg: Message = {
        id: `msg-${Date.now()}`,
        conversationId,
        senderId: conv.participantId,
        senderName: conv.participantName,
        senderAvatar: conv.participantAvatar,
        receiverId: currentUser.id,
        propertyId: conv.propertyId,
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false
      };

      setMessages(prev => [...prev, replyMsg]);
      setConversations(prev => prev.map(c => {
        if (c.id === conversationId) {
          return {
            ...c,
            lastMessage: replyText,
            lastMessageTime: 'Just now',
            unreadCount: c.unreadCount + 1
          };
        }
        return c;
      }));

      // Show toast
      showToast(`New Message from ${conv.participantName}`, replyText, "info");
    }, 1200);
  };

  const startNewConversation = (property: Property, initialText: string): string => {
    // Check if conversation already exists for this property
    const existing = conversations.find(c => c.propertyId === property.id && c.participantId === property.agent.id);
    if (existing) {
      if (initialText) sendMessage(existing.id, initialText);
      setActiveConversationId(existing.id);
      return existing.id;
    }

    const newConvId = `conv-${Date.now()}`;
    const newConv: Conversation = {
      id: newConvId,
      propertyId: property.id,
      propertyTitle: property.title,
      propertyPrice: property.price,
      propertyListingType: property.listingType,
      propertyImage: property.images[0]?.url || '',
      participantId: property.agent.id,
      participantName: property.agent.name,
      participantAvatar: property.agent.avatar,
      participantRole: property.agent.role,
      unreadCount: 0,
      lastMessage: initialText || 'Inquiry sent',
      lastMessageTime: 'Just now'
    };

    setConversations(prev => [newConv, ...prev]);

    if (initialText) {
      const initialMsg: Message = {
        id: `msg-${Date.now()}`,
        conversationId: newConvId,
        senderId: currentUser.id,
        senderName: currentUser.name,
        senderAvatar: currentUser.avatar,
        receiverId: property.agent.id,
        propertyId: property.id,
        text: initialText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: true
      };
      setMessages(prev => [...prev, initialMsg]);
    }

    setActiveConversationId(newConvId);
    return newConvId;
  };

  // User Authentication & Switching
  const switchUser = (userId: string) => {
    const user = allUsers.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      setIsUserLoggedIn(true);
      localStorage.setItem('eh_current_user_id', user.id);
      localStorage.setItem('eh_user_logged_in', 'true');
      showToast(
        "Active Profile Switched",
        `Viewing as ${user.name} (${user.role.toUpperCase()})`,
        "info"
      );
    }
  };

  const loginUser = (userIdOrEmail: string): boolean => {
    const found = allUsers.find(
      u => u.id === userIdOrEmail || u.email.toLowerCase() === userIdOrEmail.toLowerCase()
    );
    if (found) {
      setCurrentUser(found);
      setIsUserLoggedIn(true);
      localStorage.setItem('eh_user_logged_in', 'true');
      localStorage.setItem('eh_current_user_id', found.id);
      showToast(`Welcome back, ${found.name}!`, `Signed in as ${found.role.toUpperCase()}`, "success");
      return true;
    }
    const fallback = allUsers.find(u => u.role !== 'admin') || allUsers[0];
    setCurrentUser(fallback);
    setIsUserLoggedIn(true);
    localStorage.setItem('eh_user_logged_in', 'true');
    localStorage.setItem('eh_current_user_id', fallback.id);
    showToast(`Signed In as ${fallback.name}`, `Role: ${fallback.role}`, "success");
    return true;
  };

  const logoutUser = () => {
    setIsUserLoggedIn(false);
    localStorage.setItem('eh_user_logged_in', 'false');
    showToast("Signed Out", "You have signed out of your resident/agent portal.", "info");
  };

  const registerUser = (userData: Partial<User> & { password?: string }): User => {
    const cleanEmail = (userData.email || `user${Date.now()}@example.com`).trim().toLowerCase();
    
    // Check if user already exists
    const existing = allUsers.find(u => u.email.toLowerCase() === cleanEmail);
    if (existing) {
      const updatedExisting: User = {
        ...existing,
        name: userData.name || existing.name,
        phone: userData.phone || existing.phone,
        role: userData.role || existing.role,
        agencyName: userData.agencyName || existing.agencyName,
        password: userData.password || existing.password || 'password123'
      };
      setAllUsers(prev => prev.map(u => u.id === existing.id ? updatedExisting : u));
      setCurrentUser(updatedExisting);
      setIsUserLoggedIn(true);
      if (isEmailAdmin(cleanEmail)) {
        setIsAdminLoggedIn(true);
        localStorage.setItem('eh_admin_logged_in', 'true');
      }
      localStorage.setItem('eh_user_logged_in', 'true');
      localStorage.setItem('eh_current_user_id', updatedExisting.id);
      showToast("Account Updated & Signed In 🎉", `Welcome back, ${updatedExisting.name}.`, "success");
      return updatedExisting;
    }

    const newId = `user-${Date.now()}`;
    const newUser: User = {
      id: newId,
      name: userData.name || 'New Resident',
      email: cleanEmail,
      password: userData.password || 'password123',
      role: userData.role || 'buyer',
      avatar: userData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      phone: userData.phone || '+234 800 000 0000',
      bio: userData.bio || 'EstateHaven registered resident.',
      agencyName: userData.agencyName,
      agentVerificationStatus: userData.role === 'agent' || userData.role === 'landlord' ? 'pending' : 'unverified',
      verifiedBadge: false,
      preferences: {
        alertEmails: true,
        pushNotifications: true,
        currency: 'USD',
        language: 'en'
      }
    };
    
    setAllUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setIsUserLoggedIn(true);
    if (isEmailAdmin(cleanEmail)) {
      setIsAdminLoggedIn(true);
      localStorage.setItem('eh_admin_logged_in', 'true');
    }
    localStorage.setItem('eh_user_logged_in', 'true');
    localStorage.setItem('eh_current_user_id', newId);
    showToast("Account Created Successfully! 🎉", `Welcome to EstateHaven, ${newUser.name}.`, "success");
    return newUser;
  };

  // Dedicated Admin Configuration & Authentication
  const ADMIN_EMAILS = ['ucheodiaka@gmail.com', 'admin@estatehaven.com'];

  const isEmailAdmin = (email?: string | null): boolean => {
    if (!email) return false;
    const clean = email.trim().toLowerCase();
    return ADMIN_EMAILS.some(ae => ae.toLowerCase() === clean);
  };

  const isAdmin = useMemo(() => {
    if (!currentUser) return false;
    return isEmailAdmin(currentUser.email) || currentUser.role === 'admin';
  }, [currentUser]);

  const canAccessAdmin = useMemo(() => {
    return isAdmin && isAdminLoggedIn;
  }, [isAdmin, isAdminLoggedIn]);

  const adminUser = useMemo(() => {
    return allUsers.find(u => u.role === 'admin' || isEmailAdmin(u.email)) || MOCK_USERS[0];
  }, [allUsers]);

  const loginAdmin = (passcodeOrEmail?: string): boolean => {
    setIsAdminLoggedIn(true);
    localStorage.setItem('eh_admin_logged_in', 'true');
    showToast(
      "Executive Admin Access Granted 🛡️",
      `Authenticated as Uche Odiaka (${adminUser.email}) — Chief Executive & Compliance Administrator`,
      "success"
    );
    return true;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    localStorage.setItem('eh_admin_logged_in', 'false');
    showToast(
      "Admin Signed Out",
      "You have securely logged out of the Executive Admin Portal.",
      "info"
    );
  };

  // Full Credentials Login (Email + Password verification)
  const loginWithCredentials = (
    email: string,
    password?: string
  ): { success: boolean; message: string; user?: User } => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      showToast("Email Required", "Please enter your email address to sign in.", "alert");
      return { success: false, message: "Email required" };
    }

    // 1. Executive Admin login check
    if (isEmailAdmin(cleanEmail)) {
      if (password && password.trim() !== '' && password !== 'admin123' && password !== 'admin' && adminUser.password && adminUser.password !== password) {
        showToast("Invalid Password", "Incorrect password for Executive Administrator account.", "alert");
        return { success: false, message: "Incorrect password for administrator" };
      }

      setIsAdminLoggedIn(true);
      setIsUserLoggedIn(true);
      localStorage.setItem('eh_admin_logged_in', 'true');
      localStorage.setItem('eh_user_logged_in', 'true');

      const adminAcc = allUsers.find(u => u.role === 'admin' || isEmailAdmin(u.email)) || adminUser;
      setCurrentUser(adminAcc);
      localStorage.setItem('eh_current_user_id', adminAcc.id);

      showToast(
        "Executive Administrator Access 🛡️",
        `Authenticated as Administrator Uche Odiaka (${cleanEmail})`,
        "success"
      );
      navigateTo('admin_panel', 'analytics');
      setActiveModal('none');
      return { success: true, message: "Administrator authenticated", user: adminAcc };
    }

    // 2. Standard Resident / Realtor / Developer login
    const found = allUsers.find(u => u.email.toLowerCase() === cleanEmail);
    if (!found) {
      showToast(
        "Account Not Found",
        `No registered account found with "${cleanEmail}". Click 'Create New Profile' to register with your credentials.`,
        "alert"
      );
      return { success: false, message: "Account not found" };
    }

    // Password validation (defaulting mock accounts to 'password123' if unset)
    const expectedPassword = found.password || 'password123';
    if (password && password !== expectedPassword) {
      showToast(
        "Invalid Password",
        "The password you entered does not match our records. Please try again.",
        "alert"
      );
      return { success: false, message: "Invalid password" };
    }

    setCurrentUser(found);
    setIsUserLoggedIn(true);
    localStorage.setItem('eh_user_logged_in', 'true');
    localStorage.setItem('eh_current_user_id', found.id);

    showToast(
      `Welcome Back, ${found.name}! 👋`,
      `Signed in to Resident Portal as ${found.role.toUpperCase()}`,
      "success"
    );
    navigateTo('user_dashboard', 'overview');
    setActiveModal('none');
    return { success: true, message: "Signed in successfully", user: found };
  };

  // Smart Unified Email Authentication & Router
  const handleSmartEmailLogin = (
    email: string,
    password?: string,
    preferredRole?: UserRole
  ): { success: boolean; role: 'admin' | 'user'; message: string } => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      showToast("Email Required", "Please enter a valid email address.", "alert");
      return { success: false, role: 'user', message: 'Email required' };
    }

    if (isEmailAdmin(cleanEmail)) {
      // Authenticate as Designated Executive Administrator
      return loginWithCredentials(cleanEmail, password).success
        ? { success: true, role: 'admin', message: 'Admin authenticated' }
        : { success: false, role: 'admin', message: 'Admin auth failed' };
    } else {
      let found = allUsers.find(u => u.email.toLowerCase() === cleanEmail);
      if (!found) {
        // Automatically create account for new resident/agent email
        const derivedName = cleanEmail
          .split('@')[0]
          .replace(/[._-]/g, ' ')
          .replace(/\b\w/g, c => c.toUpperCase());
        
        found = {
          id: `user-${Date.now()}`,
          name: derivedName || 'Registered Resident',
          email: cleanEmail,
          password: password || 'password123',
          role: preferredRole || 'buyer',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
          phone: '+234 800 123 4567',
          bio: `${preferredRole === 'agent' ? 'Licensed Realtor' : preferredRole === 'landlord' ? 'Property Developer' : 'Luxury Property Buyer'} registered on EstateHaven.`,
          agentVerificationStatus: preferredRole === 'agent' || preferredRole === 'landlord' ? 'pending' : 'unverified',
          verifiedBadge: false,
          preferences: {
            alertEmails: true,
            pushNotifications: true,
            currency: 'USD',
            language: 'en'
          }
        };
        setAllUsers(prev => [...prev, found!]);
      }

      setCurrentUser(found);
      setIsUserLoggedIn(true);
      localStorage.setItem('eh_user_logged_in', 'true');
      localStorage.setItem('eh_current_user_id', found.id);

      showToast(
        `Welcome, ${found.name}! 👋`,
        `Signed in to Resident Portal as ${found.role.toUpperCase()} (${cleanEmail})`,
        "success"
      );
      navigateTo('user_dashboard', 'overview');
      setActiveModal('none');
      return { success: true, role: 'user', message: `User authenticated as ${found.role}` };
    }
  };

  const loginWithGoogle = (customAccount?: {
    email: string;
    name: string;
    avatar?: string;
    role?: UserRole;
  }) => {
    const googleEmail = (customAccount?.email || 'ucheodiaka@gmail.com').trim().toLowerCase();
    const googleName = customAccount?.name || (isEmailAdmin(googleEmail) ? 'Uche Odiaka' : 'Google User');
    const googleAvatar = customAccount?.avatar || (isEmailAdmin(googleEmail)
      ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'
      : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80');

    if (isEmailAdmin(googleEmail)) {
      setIsAdminLoggedIn(true);
      setIsUserLoggedIn(true);
      localStorage.setItem('eh_admin_logged_in', 'true');
      localStorage.setItem('eh_user_logged_in', 'true');
      const adminAcc = allUsers.find(u => u.role === 'admin' || isEmailAdmin(u.email)) || adminUser;
      setCurrentUser(adminAcc);
      localStorage.setItem('eh_current_user_id', adminAcc.id);
      showToast(
        "Signed in with Google 🛡️",
        `Authenticated as Executive Administrator ${adminAcc.name} (${googleEmail})`,
        "success"
      );
      navigateTo('admin_panel', 'analytics');
      setActiveModal('none');
      return;
    }

    let found = allUsers.find(u => u.email.toLowerCase() === googleEmail);
    if (!found) {
      found = {
        id: `google-user-${Date.now()}`,
        name: googleName,
        email: googleEmail,
        role: customAccount?.role || 'buyer',
        avatar: googleAvatar,
        phone: '+234 800 123 4567',
        bio: 'Google Verified Resident on EstateHaven.',
        agentVerificationStatus: 'unverified',
        verifiedBadge: false,
        preferences: {
          alertEmails: true,
          pushNotifications: true,
          currency: 'USD',
          language: 'en'
        }
      };
      setAllUsers(prev => [...prev, found!]);
    }

    setCurrentUser(found);
    setIsUserLoggedIn(true);
    localStorage.setItem('eh_user_logged_in', 'true');
    localStorage.setItem('eh_current_user_id', found.id);

    showToast(
      "Google Sign-In Successful ✓",
      `Welcome to EstateHaven, ${found.name}! (${googleEmail})`,
      "success"
    );
    navigateTo('user_dashboard', 'overview');
    setActiveModal('none');
  };

  return (
    <AppContext.Provider
      value={{
        currentAppView,
        setCurrentAppView,
        userDashboardTab,
        setUserDashboardTab,
        adminPanelTab,
        setAdminPanelTab,
        navigateTo,
        properties,
        filteredProperties,
        searchCriteria,
        setSearchCriteria,
        currentUser,
        allUsers,
        switchUser,
        isUserLoggedIn,
        loginUser,
        logoutUser,
        registerUser,
        loginWithCredentials,
        loginWithGoogle,
        isAdmin,
        canAccessAdmin,
        isAdminLoggedIn,
        adminUser,
        loginAdmin,
        logoutAdmin,
        handleSmartEmailLogin,
        isEmailAdmin,
        viewMode,
        setViewMode,
        favorites,
        toggleFavorite,
        savedSearches,
        saveSearch,
        deleteSavedSearch,
        toggleSearchAlerts,
        simulateNewPropertyAlert,
        notifications,
        markNotificationRead,
        clearAllNotifications,
        conversations,
        messages,
        activeConversationId,
        setActiveConversationId,
        sendMessage,
        startNewConversation,
        simulateAgentReply,
        bookings,
        addBooking,
        cancelBooking,
        currentLanguage,
        setLanguage,
        t,
        isDarkMode,
        toggleDarkMode,
        selectedProperty,
        openPropertyDetail,
        closePropertyDetail,
        activeModal,
        setActiveModal,
        recentViews,
        recentProperties,
        recordRecentView,
        removeRecentView,
        clearRecentViews,
        addProperty,
        approveProperty,
        rejectProperty,
        verifyPropertyDocument,
        requestDocumentRevision,
        pendingApprovalsCount,
        simulatePendingListingSubmission,
        agentCredentials,
        submitAgentCredential,
        approveAgentCredential,
        rejectAgentCredential,
        grantAgentVerifiedBadge,
        revokeAgentVerifiedBadge,
        simulateAgentCredentialSubmission,
        pendingCredentialsCount,
        toastMessage,
        showToast,
        clearToast,
        resetFilters
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
