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
  ListingType
} from '../types';
import {
  INITIAL_PROPERTIES,
  MOCK_USERS,
  INITIAL_CONVERSATIONS,
  INITIAL_MESSAGES,
  INITIAL_BOOKINGS,
  INITIAL_SAVED_SEARCHES,
  INITIAL_NOTIFICATIONS
} from '../data/mockData';
import { Language, translations, TranslationDictionary } from '../lib/translations';

interface AppContextType {
  properties: Property[];
  filteredProperties: Property[];
  searchCriteria: SearchCriteria;
  setSearchCriteria: React.Dispatch<React.SetStateAction<SearchCriteria>>;
  currentUser: User;
  allUsers: User[];
  switchUser: (userId: string) => void;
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
  activeModal: 'none' | 'detail' | 'post_property' | 'saved_searches' | 'calendar' | 'messages' | 'profile' | 'advanced_filters' | 'notification_drawer';
  setActiveModal: (modal: 'none' | 'detail' | 'post_property' | 'saved_searches' | 'calendar' | 'messages' | 'profile' | 'advanced_filters' | 'notification_drawer') => void;
  addProperty: (propertyData: Omit<Property, 'id' | 'createdAt' | 'viewsCount'>) => Property;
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
  // Local storage initialization helpers
  const [properties, setProperties] = useState<Property[]>(() => {
    const saved = localStorage.getItem('eh_properties');
    return saved ? JSON.parse(saved) : INITIAL_PROPERTIES;
  });

  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>(DEFAULT_CRITERIA);
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS[0]);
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
  const [activeModal, setActiveModal] = useState<'none' | 'detail' | 'post_property' | 'saved_searches' | 'calendar' | 'messages' | 'profile' | 'advanced_filters' | 'notification_drawer'>('none');
  const [activeConversationId, setActiveConversationId] = useState<string | null>('conv-1');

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
    localStorage.setItem('eh_conversations', JSON.stringify(conversations));
    localStorage.setItem('eh_messages', JSON.stringify(messages));
  }, [conversations, messages]);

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

  const switchUser = (userId: string) => {
    const found = MOCK_USERS.find(u => u.id === userId);
    if (found) {
      setCurrentUser(found);
      showToast("Profile Switched", `Switched active user to ${found.name} (${found.role.toUpperCase()})`, "info");
    }
  };

  const openPropertyDetail = (property: Property) => {
    setSelectedProperty(property);
    setActiveModal('detail');
    // Increment view count
    setProperties(prev => prev.map(p => p.id === property.id ? { ...p, viewsCount: p.viewsCount + 1 } : p));
  };

  const closePropertyDetail = () => {
    setSelectedProperty(null);
    if (activeModal === 'detail') setActiveModal('none');
  };

  const addProperty = (propertyData: Omit<Property, 'id' | 'createdAt' | 'viewsCount'>): Property => {
    const newProp: Property = {
      ...propertyData,
      id: `prop-${Date.now()}`,
      viewsCount: 1,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setProperties(prev => [newProp, ...prev]);
    showToast("Listing Published", `"${newProp.title}" is now live on EstateHaven!`, "success");
    return newProp;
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
      body: `A new property matching your search "${search?.name || 'Saved Search'}" was just published at $4,500/mo.`,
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

  return (
    <AppContext.Provider
      value={{
        properties,
        filteredProperties,
        searchCriteria,
        setSearchCriteria,
        currentUser,
        allUsers: MOCK_USERS,
        switchUser,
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
        addProperty,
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
