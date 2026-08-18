export type Language = 'en' | 'es' | 'fr' | 'de' | 'zh' | 'ar';

export interface TranslationDictionary {
  appName: string;
  tagline: string;
  navExplore: string;
  navMap: string;
  navPostProperty: string;
  navSavedSearches: string;
  navCalendar: string;
  navMessages: string;
  navProfile: string;
  
  // Search & Filters
  searchPlaceholder: string;
  filterAll: string;
  forRent: string;
  forSale: string;
  propertyType: string;
  priceRange: string;
  anyPrice: string;
  bedrooms: string;
  bathrooms: string;
  minPrice: string;
  maxPrice: string;
  amenities: string;
  moreFilters: string;
  clearFilters: string;
  applyFilters: string;
  resultsFound: string;
  
  // Property Card
  perMonth: string;
  beds: string;
  baths: string;
  sqft: string;
  viewDetails: string;
  scheduleViewing: string;
  contactAgent: string;
  anglesAvailable: string;
  
  // Property Details
  anglesGallery: string;
  virtualTour: string;
  overview: string;
  featuresAndAmenities: string;
  locationAndMap: string;
  agentInfo: string;
  verifiedAgent: string;
  landlord: string;
  monthlyMortgageCalc: string;
  estimatedPrice: string;
  aiDescriptionBadge: string;
  
  // Schedule Tour
  selectDateAndTime: string;
  tourType: string;
  inPersonTour: string;
  virtualVideoTour: string;
  yourName: string;
  yourPhone: string;
  notesOptional: string;
  confirmBooking: string;
  bookingSuccess: string;
  
  // Messaging
  inbox: string;
  typeMessage: string;
  sendMessage: string;
  quickQuestions: string;
  instantResponseSim: string;
  
  // Saved Searches & Alerts
  savedSearchTitle: string;
  createSavedSearch: string;
  emailAlerts: string;
  pushAlerts: string;
  simulateAlert: string;
  alertSimulatedSuccess: string;
  
  // Posting Property
  postPropertyTitle: string;
  stepBasicInfo: string;
  stepSpecsAndAmenities: string;
  stepPhotosAndAngles: string;
  stepAiAssistant: string;
  stepReview: string;
  addPhotoAngle: string;
  generateAiDescription: string;
  publishListing: string;

  // View Modes
  gridView: string;
  mapView: string;
  splitView: string;

  // User Roles
  buyerRenter: string;
  agent: string;
  switchUserRole: string;
  myListings: string;
  savedFavorites: string;
  myBookings: string;
  darkLightMode: string;
  recentViews: string;
  clearRecentViews: string;
  cachedOffline: string;
  navRecentViews: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    appName: "EstateHaven",
    tagline: "Find Your Dream Home & Premier Rental Properties",
    navExplore: "Explore Properties",
    navMap: "Map View",
    navPostProperty: "Post Property",
    navSavedSearches: "Saved Searches & Alerts",
    navCalendar: "Viewing Calendar",
    navMessages: "Messages",
    navProfile: "My Account",
    
    searchPlaceholder: "Search by city, neighborhood, zip or address...",
    filterAll: "All Properties",
    forRent: "For Rent",
    forSale: "For Sale",
    propertyType: "Property Type",
    priceRange: "Price Range",
    anyPrice: "Any Price",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    minPrice: "Min Price",
    maxPrice: "Max Price",
    amenities: "Amenities",
    moreFilters: "All Filters",
    clearFilters: "Clear All",
    applyFilters: "Apply Filters",
    resultsFound: "Properties Found",
    
    perMonth: "/mo",
    beds: "beds",
    baths: "baths",
    sqft: "sqft",
    viewDetails: "View Details",
    scheduleViewing: "Schedule Viewing",
    contactAgent: "Contact Agent",
    anglesAvailable: "Photo Angles",
    
    anglesGallery: "Multi-Angle Photo Gallery",
    virtualTour: "3D Virtual Tour",
    overview: "Property Overview",
    featuresAndAmenities: "Features & Amenities",
    locationAndMap: "Neighborhood & Location",
    agentInfo: "Listing Agent & Landlord",
    verifiedAgent: "Verified Partner Agent",
    landlord: "Property Landlord",
    monthlyMortgageCalc: "Price Breakdown & Calculator",
    estimatedPrice: "AI Estimated Value",
    aiDescriptionBadge: "AI Generated Highlights",
    
    selectDateAndTime: "Select Viewing Date & Time Slot",
    tourType: "Viewing Type",
    inPersonTour: "In-Person Tour",
    virtualVideoTour: "Virtual Video Call Tour",
    yourName: "Your Full Name",
    yourPhone: "Your Phone Number",
    notesOptional: "Additional notes or questions for agent...",
    confirmBooking: "Confirm Viewing Appointment",
    bookingSuccess: "Viewing Tour Successfully Scheduled!",
    
    inbox: "Messages & Inquiries",
    typeMessage: "Type a message to the agent...",
    sendMessage: "Send",
    quickQuestions: "Quick Inquiries:",
    instantResponseSim: "Simulate Agent Reply",
    
    savedSearchTitle: "Saved Searches & Property Alerts",
    createSavedSearch: "Save Current Search Filters",
    emailAlerts: "Email Alerts",
    pushAlerts: "Instant Push Notifications",
    simulateAlert: "Simulate Instant Alert Match",
    alertSimulatedSuccess: "New matching property alert simulated!",
    
    postPropertyTitle: "Add New Property Listing",
    stepBasicInfo: "1. Basic Details",
    stepSpecsAndAmenities: "2. Specs & Amenities",
    stepPhotosAndAngles: "3. Multi-Angle Photos",
    stepAiAssistant: "4. AI Copy Assistant",
    stepReview: "5. Review & Publish",
    addPhotoAngle: "Add Photo Angle",
    generateAiDescription: "Generate Description with Gemini AI",
    publishListing: "Publish Listing Live",

    gridView: "Grid View",
    mapView: "Map View",
    splitView: "Split View",

    buyerRenter: "Buyer / Renter",
    agent: "Real Estate Agent",
    switchUserRole: "Switch User Profile / Role",
    myListings: "My Listed Properties",
    savedFavorites: "Saved Favorites",
    myBookings: "My Scheduled Viewings",
    darkLightMode: "Toggle Dark Mode",
    recentViews: "Recently Viewed",
    clearRecentViews: "Clear History",
    cachedOffline: "Cached Offline",
    navRecentViews: "Recent Views"
  },
  es: {
    appName: "EstateHaven",
    tagline: "Encuentra la Casa de tus Sueños y Propiedades en Alquiler",
    navExplore: "Explorar Propiedades",
    navMap: "Vista de Mapa",
    navPostProperty: "Publicar Propiedad",
    navSavedSearches: "Búsquedas y Alertas",
    navCalendar: "Calendario de Visitas",
    navMessages: "Mensajes",
    navProfile: "Mi Cuenta",
    
    searchPlaceholder: "Buscar por ciudad, barrio, código postal...",
    filterAll: "Todas las Propiedades",
    forRent: "En Alquiler",
    forSale: "En Venta",
    propertyType: "Tipo de Propiedad",
    priceRange: "Rango de Precio",
    anyPrice: "Cualquier Precio",
    bedrooms: "Habitaciones",
    bathrooms: "Baños",
    minPrice: "Precio Mín.",
    maxPrice: "Precio Máx.",
    amenities: "Comodidades",
    moreFilters: "Más Filtros",
    clearFilters: "Limpiar Todo",
    applyFilters: "Aplicar Filtros",
    resultsFound: "Propiedades Encontradas",
    
    perMonth: "/mes",
    beds: "hab",
    baths: "baños",
    sqft: "m²",
    viewDetails: "Ver Detalles",
    scheduleViewing: "Agendar Visita",
    contactAgent: "Contactar Agente",
    anglesAvailable: "Ángulos de Fotos",
    
    anglesGallery: "Galería de Múltiples Ángulos",
    virtualTour: "Recorrido Virtual 3D",
    overview: "Resumen de la Propiedad",
    featuresAndAmenities: "Características y Comodidades",
    locationAndMap: "Ubicación y Mapa",
    agentInfo: "Información del Agente",
    verifiedAgent: "Agente Verificado",
    landlord: "Propietario",
    monthlyMortgageCalc: "Calculadora de Costos",
    estimatedPrice: "Valor Estimado por IA",
    aiDescriptionBadge: "Destacados por IA",
    
    selectDateAndTime: "Seleccionar Fecha y Hora de Visita",
    tourType: "Tipo de Visita",
    inPersonTour: "Visita Presencial",
    virtualVideoTour: "Recorrido Virtual en Video",
    yourName: "Nombre Completo",
    yourPhone: "Número de Teléfono",
    notesOptional: "Notas adicionales para el agente...",
    confirmBooking: "Confirmar Cita de Visita",
    bookingSuccess: "¡Visita Agendada con Éxito!",
    
    inbox: "Mensajes e Inquietudes",
    typeMessage: "Escribe un mensaje al agente...",
    sendMessage: "Enviar",
    quickQuestions: "Consultas Rápidas:",
    instantResponseSim: "Simular Respuesta del Agente",
    
    savedSearchTitle: "Búsquedas Guardadas y Alertas",
    createSavedSearch: "Guardar Búsqueda Actual",
    emailAlerts: "Alertas por Correo",
    pushAlerts: "Notificaciones Push",
    simulateAlert: "Simular Alerta Instantánea",
    alertSimulatedSuccess: "¡Alerta de nueva propiedad simulada!",
    
    postPropertyTitle: "Publicar Nueva Propiedad",
    stepBasicInfo: "1. Detalles Básicos",
    stepSpecsAndAmenities: "2. Especificaciones y Servicios",
    stepPhotosAndAngles: "3. Fotos Multi-Ángulo",
    stepAiAssistant: "4. Asistente IA Gemini",
    stepReview: "5. Revisar y Publicar",
    addPhotoAngle: "Añadir Ángulo de Foto",
    generateAiDescription: "Generar Descripción con IA",
    publishListing: "Publicar Propiedad",

    gridView: "Cuadrícula",
    mapView: "Mapa",
    splitView: "Dividido",

    buyerRenter: "Comprador / Inquilino",
    agent: "Agente Inmobiliario",
    switchUserRole: "Cambiar Perfil / Rol",
    myListings: "Mis Propiedades",
    savedFavorites: "Favoritos Guardados",
    myBookings: "Mis Visitas Agendadas",
    darkLightMode: "Modo Oscuro",
    recentViews: "Vistos Recientemente",
    clearRecentViews: "Borrar Historial",
    cachedOffline: "Caché Offline",
    navRecentViews: "Vistos Recientes"
  },
  fr: {
    appName: "EstateHaven",
    tagline: "Trouvez la maison de vos rêves et des biens en location",
    navExplore: "Explorer les biens",
    navMap: "Carte interactive",
    navPostProperty: "Déposer une annonce",
    navSavedSearches: "Recherches & Alertes",
    navCalendar: "Calendrier des visites",
    navMessages: "Messagerie",
    navProfile: "Mon Compte",
    
    searchPlaceholder: "Rechercher par ville, quartier ou adresse...",
    filterAll: "Tous les biens",
    forRent: "À Louer",
    forSale: "À Vendre",
    propertyType: "Type de bien",
    priceRange: "Gamme de prix",
    anyPrice: "Tous les prix",
    bedrooms: "Chambres",
    bathrooms: "Salles de bain",
    minPrice: "Prix Min",
    maxPrice: "Prix Max",
    amenities: "Équipements",
    moreFilters: "Tous les filtres",
    clearFilters: "Réinitialiser",
    applyFilters: "Appliquer",
    resultsFound: "Biens trouvés",
    
    perMonth: "/mois",
    beds: "ch.",
    baths: "sdb",
    sqft: "m²",
    viewDetails: "Voir Détails",
    scheduleViewing: "Planifier une visite",
    contactAgent: "Contacter l'agent",
    anglesAvailable: "Angles de vue",
    
    anglesGallery: "Galerie Photos Multi-Angles",
    virtualTour: "Visite Virtuelle 3D",
    overview: "Aperçu du bien",
    featuresAndAmenities: "Équipements & Prestations",
    locationAndMap: "Localisation & Carte",
    agentInfo: "Agent & Propriétaire",
    verifiedAgent: "Agent Partenaire Vérifié",
    landlord: "Bailleur",
    monthlyMortgageCalc: "Calculateur de coût",
    estimatedPrice: "Estimation IA",
    aiDescriptionBadge: "Généré par l'IA",
    
    selectDateAndTime: "Sélectionner la date et l'heure",
    tourType: "Type de visite",
    inPersonTour: "Visite en personne",
    virtualVideoTour: "Visite en visioconférence",
    yourName: "Nom complet",
    yourPhone: "Téléphone",
    notesOptional: "Notes ou questions...",
    confirmBooking: "Confirmer le rendez-vous",
    bookingSuccess: "Visite réservée avec succès!",
    
    inbox: "Messagerie & Demandes",
    typeMessage: "Écrire un message...",
    sendMessage: "Envoyer",
    quickQuestions: "Questions rapides:",
    instantResponseSim: "Simuler réponse agent",
    
    savedSearchTitle: "Recherches enregistrées & Alertes",
    createSavedSearch: "Sauvegarder la recherche",
    emailAlerts: "Alertes e-mail",
    pushAlerts: "Notifications instantanées",
    simulateAlert: "Simuler une nouvelle alerte",
    alertSimulatedSuccess: "Nouvelle alerte simulée!",
    
    postPropertyTitle: "Déposer une nouvelle annonce",
    stepBasicInfo: "1. Infos de base",
    stepSpecsAndAmenities: "2. Caractéristiques",
    stepPhotosAndAngles: "3. Photos multi-angles",
    stepAiAssistant: "4. Assistant IA",
    stepReview: "5. Publier",
    addPhotoAngle: "Ajouter un angle",
    generateAiDescription: "Générer avec Gemini IA",
    publishListing: "Publier l'annonce",

    gridView: "Grille",
    mapView: "Carte",
    splitView: "Mixte",

    buyerRenter: "Acheteur / Locataire",
    agent: "Agent Immobilier",
    switchUserRole: "Changer de rôle",
    myListings: "Mes Annonces",
    savedFavorites: "Favoris",
    myBookings: "Mes Visites",
    darkLightMode: "Mode Sombre",
    recentViews: "Vus Récemment",
    clearRecentViews: "Effacer l'historique",
    cachedOffline: "Caché Hors-Ligne",
    navRecentViews: "Vus Récemment"
  },
  de: {
    appName: "EstateHaven",
    tagline: "Finden Sie Ihr Traumhaus und exklusive Mietobjekte",
    navExplore: "Immobilien suchen",
    navMap: "Kartenansicht",
    navPostProperty: "Inserieren",
    navSavedSearches: "Suchen & Alerts",
    navCalendar: "Besichtigungen",
    navMessages: "Nachrichten",
    navProfile: "Mein Konto",
    
    searchPlaceholder: "Stadt, Stadtteil oder Adresse suchen...",
    filterAll: "Alle Objekte",
    forRent: "Zur Miete",
    forSale: "Zum Kauf",
    propertyType: "Immobilientyp",
    priceRange: "Preisspanne",
    anyPrice: "Jeder Preis",
    bedrooms: "Schlafzimmer",
    bathrooms: "Badezimmer",
    minPrice: "Min Preis",
    maxPrice: "Max Preis",
    amenities: "Ausstattung",
    moreFilters: "Alle Filter",
    clearFilters: "Zurücksetzen",
    applyFilters: "Anwenden",
    resultsFound: "Gefundene Objekte",
    
    perMonth: "/Monat",
    beds: "Zimmer",
    baths: "Bäder",
    sqft: "m²",
    viewDetails: "Details anzeigen",
    scheduleViewing: "Besichtigung buchen",
    contactAgent: "Makler kontaktieren",
    anglesAvailable: "Blickwinkel",
    
    anglesGallery: "Multi-Angle Fotogalerie",
    virtualTour: "3D Virtueller Rundgang",
    overview: "Objektbeschreibung",
    featuresAndAmenities: "Ausstattung & Merkmale",
    locationAndMap: "Lage & Karte",
    agentInfo: "Makler & Vermieter",
    verifiedAgent: "Geprüfter Partner-Makler",
    landlord: "Vermieter",
    monthlyMortgageCalc: "Kostenrechner",
    estimatedPrice: "KI Marktwertschätzung",
    aiDescriptionBadge: "KI Generierter Text",
    
    selectDateAndTime: "Datum und Uhrzeit wählen",
    tourType: "Art der Besichtigung",
    inPersonTour: "Vor-Ort Besichtigung",
    virtualVideoTour: "Virtueller Video-Call Rundgang",
    yourName: "Vollständiger Name",
    yourPhone: "Telefonnummer",
    notesOptional: "Hinweise für den Makler...",
    confirmBooking: "Termin verbindlich buchen",
    bookingSuccess: "Besichtigung erfolgreich gebucht!",
    
    inbox: "Nachrichten & Anfragen",
    typeMessage: "Nachricht an Makler schreiben...",
    sendMessage: "Senden",
    quickQuestions: "Schnellanfragen:",
    instantResponseSim: "Makler-Antwort simulieren",
    
    savedSearchTitle: "Gespeicherte Suchen & Suchaufträge",
    createSavedSearch: "Suchauftrag speichern",
    emailAlerts: "E-Mail Benachrichtigungen",
    pushAlerts: "Push-Mitteilungen",
    simulateAlert: "Treffer simulieren",
    alertSimulatedSuccess: "Neues Objekt-Matching simuliert!",
    
    postPropertyTitle: "Neue Immobilie inserieren",
    stepBasicInfo: "1. Basisdaten",
    stepSpecsAndAmenities: "2. Ausstattung",
    stepPhotosAndAngles: "3. Fotos & Perspektiven",
    stepAiAssistant: "4. KI-Textassistent",
    stepReview: "5. Veröffentlichen",
    addPhotoAngle: "Perspektive hinzufügen",
    generateAiDescription: "Mit Gemini KI erstellen",
    publishListing: "Inserat freischalten",

    gridView: "Raster",
    mapView: "Karte",
    splitView: "Geteilt",

    buyerRenter: "Käufer / Mieter",
    agent: "Immobilienmakler",
    switchUserRole: "Profil / Rolle wechseln",
    myListings: "Meine Inserate",
    savedFavorites: "Merkliste",
    myBookings: "Meine Besichtigungen",
    darkLightMode: "Dunkelmodus",
    recentViews: "Zuletzt Angesehen",
    clearRecentViews: "Verlauf löschen",
    cachedOffline: "Offline Gespeichert",
    navRecentViews: "Zuletzt Angesehen"
  },
  zh: {
    appName: "EstateHaven",
    tagline: "寻找您的理想家园与精选房源",
    navExplore: "探索房源",
    navMap: "地图模式",
    navPostProperty: "发布房源",
    navSavedSearches: "保存的搜索与提醒",
    navCalendar: "看房日程",
    navMessages: "消息中心",
    navProfile: "个人中心",
    
    searchPlaceholder: "输入城市、社区或地址...",
    filterAll: "所有房源",
    forRent: "出租",
    forSale: "出售",
    propertyType: "物业类型",
    priceRange: "价格区间",
    anyPrice: "不限价格",
    bedrooms: "卧室",
    bathrooms: "卫生间",
    minPrice: "最低价",
    maxPrice: "最高价",
    amenities: "配套设施",
    moreFilters: "高级筛选",
    clearFilters: "重置筛选",
    applyFilters: "应用筛选",
    resultsFound: "找到的房源",
    
    perMonth: "/月",
    beds: "室",
    baths: "卫",
    sqft: "平方英尺",
    viewDetails: "查看详情",
    scheduleViewing: "预约看房",
    contactAgent: "联系经纪人",
    anglesAvailable: "多视角实拍",
    
    anglesGallery: "多角度全景图库",
    virtualTour: "3D VR 看房",
    overview: "房源概览",
    featuresAndAmenities: "房屋特色与设施",
    locationAndMap: "地理位置与周边",
    agentInfo: "房源经纪人与房东",
    verifiedAgent: "认证房产经纪人",
    landlord: "认证房东",
    monthlyMortgageCalc: "房贷与费用计算器",
    estimatedPrice: "AI 智能估值",
    aiDescriptionBadge: "AI 智能推荐",
    
    selectDateAndTime: "选择看房日期与时间段",
    tourType: "看房方式",
    inPersonTour: "实地看房",
    virtualVideoTour: "VR 视频远程带看",
    yourName: "您的姓名",
    yourPhone: "联系电话",
    notesOptional: "备注或想询问的问题...",
    confirmBooking: "确认预约看房",
    bookingSuccess: "预约成功！",
    
    inbox: "消息与咨询",
    typeMessage: "向经纪人发送消息...",
    sendMessage: "发送",
    quickQuestions: "快捷咨询：",
    instantResponseSim: "模拟经纪人回复",
    
    savedSearchTitle: "保存的搜索与房源提醒",
    createSavedSearch: "保存当前搜索条件",
    emailAlerts: "邮件提醒",
    pushAlerts: "App 实时推送",
    simulateAlert: "模拟匹配推送",
    alertSimulatedSuccess: "已成功模拟新房源匹配推送！",
    
    postPropertyTitle: "发布新房源",
    stepBasicInfo: "1. 基本信息",
    stepSpecsAndAmenities: "2. 户型与设施",
    stepPhotosAndAngles: "3. 多角度实拍图",
    stepAiAssistant: "4. Gemini AI 润色",
    stepReview: "5. 确认并发布",
    addPhotoAngle: "添加实拍视角",
    generateAiDescription: "使用 Gemini AI 生成描述",
    publishListing: "立即发布",

    gridView: "网格视图",
    mapView: "地图视图",
    splitView: "分屏视图",

    buyerRenter: "买家 / 租客",
    agent: "房产经纪人",
    switchUserRole: "切换身份 / 角色",
    myListings: "我发布的房源",
    savedFavorites: "收藏的房源",
    myBookings: "我的看房预约",
    darkLightMode: "深色模式",
    recentViews: "最近浏览记录",
    clearRecentViews: "清空浏览历史",
    cachedOffline: "已离线缓存",
    navRecentViews: "最近浏览"
  },
  ar: {
    appName: "EstateHaven",
    tagline: "اعثر على بيت أحلامك والعقارات الفاخرة للايجار والبيع",
    navExplore: "استكشاف العقارات",
    navMap: "عرض الخريطة",
    navPostProperty: "إضافة عقار",
    navSavedSearches: "البحوث المحفوظة والتنبيهات",
    navCalendar: "جدول المعاينات",
    navMessages: "الرسائل",
    navProfile: "حسابي",
    
    searchPlaceholder: "ابحث بالمدينة أو الحي أو العنوان...",
    filterAll: "جميع العقارات",
    forRent: "للايجار",
    forSale: "للبيع",
    propertyType: "نوع العقار",
    priceRange: "نطاق السعر",
    anyPrice: "أي سعر",
    bedrooms: "غرف النوم",
    bathrooms: "حمامات",
    minPrice: "أقل سعر",
    maxPrice: "أعلى سعر",
    amenities: "المرافق والخدمات",
    moreFilters: "تصفية متقدمة",
    clearFilters: "إعادة ضبط",
    applyFilters: "تطبيق التصفية",
    resultsFound: "عقارات متاحة",
    
    perMonth: "/شهرياً",
    beds: "غرف",
    baths: "حمامات",
    sqft: "قدم²",
    viewDetails: "عرض التفاصيل",
    scheduleViewing: "حجز معاينة",
    contactAgent: "الاتصال بالوكيل",
    anglesAvailable: "زوايا التصوير",
    
    anglesGallery: "معرض الصور متعدّد الزوايا",
    virtualTour: "جولة افتراضية 3D",
    overview: "نظرة عامة على العقار",
    featuresAndAmenities: "الميزات والمرافق",
    locationAndMap: "الموقع والحي",
    agentInfo: "الوكيل والمالك",
    verifiedAgent: "وكيل معتمد",
    landlord: "مالك العقار",
    monthlyMortgageCalc: "حاسبة التكاليف",
    estimatedPrice: "التقييم بالذكاء الاصطناعي",
    aiDescriptionBadge: "وصف بالذكاء الاصطناعي",
    
    selectDateAndTime: "حدد تاريخ ووقت المعاينة",
    tourType: "نوع الجولة",
    inPersonTour: "معاينة ميدانية",
    virtualVideoTour: "جولة افتراضية بالفيديو",
    yourName: "الاسم الكامل",
    yourPhone: "رقم الهاتف",
    notesOptional: "ملاحظات أو أسئلة للوكيل...",
    confirmBooking: "تأكيد موعد المعاينة",
    bookingSuccess: "تم حجز موعد المعاينة بنجاح!",
    
    inbox: "الرسائل والاستفسارات",
    typeMessage: "اكتب رسالة للوكيل...",
    sendMessage: "إرسال",
    quickQuestions: "أسئلة سريعة:",
    instantResponseSim: "محاكاة رد الوكيل",
    
    savedSearchTitle: "البحوث المحفوظة وتنبيهات العقارات",
    createSavedSearch: "حفظ معايير البحث",
    emailAlerts: "تنبيهات البريد الإلكتروني",
    pushAlerts: "إشعارات فورية",
    simulateAlert: "محاكاة تنبيه عقار جديد",
    alertSimulatedSuccess: "تمت محاكاة وصول تنبيه عقار جديد!",
    
    postPropertyTitle: "إضافة عقار جديد",
    stepBasicInfo: "1. التفاصيل الأساسية",
    stepSpecsAndAmenities: "2. المواصفات والمرافق",
    stepPhotosAndAngles: "3. صور متعددة الزوايا",
    stepAiAssistant: "4. المساعد الذكي",
    stepReview: "5. المراجعة والنشر",
    addPhotoAngle: "إضافة زاويه تصوير",
    generateAiDescription: "إنشاء الوصف بالذكاء الاصطناعي",
    publishListing: "نشر العقار الآن",

    gridView: "شبكة",
    mapView: "خريطة",
    splitView: "شاشة مقسمة",

    buyerRenter: "مشتري / مستأجر",
    agent: "وكيل عقاري",
    switchUserRole: "تبديل الملف الشخصي",
    myListings: "عقاراتي المعروضة",
    savedFavorites: "المفضلة",
    myBookings: "مواعيد معايناتي",
    darkLightMode: "الوضع الداكن",
    recentViews: "العقارات التي تمت زيارتها",
    clearRecentViews: "مسح السجل",
    cachedOffline: "مخزن محلياً",
    navRecentViews: "المعاينات الأخيرة"
  }
};
