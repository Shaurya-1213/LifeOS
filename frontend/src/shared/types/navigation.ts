import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthNavigationParamList = {
  Login: undefined;
};

export type HomeStackParamList = {
  HomeScreen: undefined;
  FinanceDashboard: undefined;
  PaymentList: undefined;
  PaymentDetails: { id: string };
  AddEditPayment: { payment?: any };
  MoneyLentList: undefined;
  MoneyLentDetails: { id: string };
  MoneyBorrowedList: undefined;
  MoneyBorrowedDetails: { id: string };
  FinanceAnalytics: undefined;
  AssistantScreen: undefined;
  NotificationCenter: undefined;
  WorkspaceCreateScreen: undefined;
  WorkspaceMembersScreen: undefined;
  WorkspaceSettingsScreen: undefined;
  SecurityDashboardScreen: undefined;
  ActivityFeedScreen: undefined;
  RecentlyViewedScreen: undefined;
  FavoritesScreen: undefined;
  IntelligenceScreen: undefined;
  TimelineHomeScreen: undefined;
  SyncDashboardScreen: undefined;
  WorkflowExecutionDetailsScreen: { id?: string };
  ExploreScreen: undefined;
  AccountScreen: undefined;

  // Travel domain direct routes
  TravelDashboard: undefined;
  TripList: undefined;
  TripDetails: { id: string };
  AddEditTrip: { id?: string };
  BucketList: undefined;
  Places: undefined;
  VisitedPlaces: undefined;
  PlaceDetails: { id: string };
  PlaceSearch: undefined;
  ItineraryPlanner: { tripId: string };
  TripItinerary: { tripId?: string; id?: string } | undefined;
  TravelStatistics: undefined;

  // Vehicle domain direct routes
  VehicleDashboard: undefined;
  VehicleList: undefined;
  VehicleDetails: { id: string };
  AddEditVehicle: { id?: string };
  ServiceHistory: undefined;
  VehicleServiceMaintenance?: { vehicleId?: string };
  FuelHistory: undefined;
  RepairHistory?: { vehicleId?: string };
  PollutionCertificates: undefined;
  VehicleDocuments: undefined;
  VehicleInsurance?: { vehicleId?: string };
  VehicleExpenses?: { vehicleId?: string };
  Challans: undefined;
  VehicleAnalytics: undefined;

  // Document domain direct routes
  DocumentDashboard: undefined;
  DocumentList: undefined;
  DocumentDetails: { id: string };
  UploadDocument: { id?: string };
  Categories: undefined;
  Tags: undefined;
  DocumentAnalytics: undefined;
  ExpiryCenter: undefined;

  // Productivity domain direct routes
  PlannerScreen: undefined;

  // Business domain direct routes
  BusinessDashboard: undefined;
  CompanyList: undefined;
  CompanyDetails: { id: string };
  AddEditCompany: { id?: string };
  ProjectList: undefined;
  ProjectDetails: { id: string };
  AddEditProject: { id?: string };
  IdeaList: undefined;
  IdeaDetails: { id: string };
  AddEditIdea: { id?: string };
  ClientList: undefined;
  ClientDetails: { id: string };
  AddEditClient: { id?: string };
  MeetingCalendar: undefined;
  MeetingDetails: { id: string };
  AddEditMeeting: { id?: string };
  BusinessAnalytics: undefined;

  // Entertainment domain direct routes
  EntertainmentDashboard: undefined;
  MediaLibrary: undefined;
  MediaDetails: { id: string };
  AddEditMedia: { id?: string };
  Favorites: undefined;
  ContinueWatching: undefined;
  ContinueReading: undefined;
  ContinueListening: undefined;
  Statistics: undefined;

  // Food domain direct routes
  FoodDashboard: undefined;
  FoodLibrary: undefined;
  FoodDetails: { id: string };
  AddEditFood: { id?: string };
  ExperienceDetails: { id: string };
  AddEditExperience: { id?: string };
  Wishlist: undefined;
  FoodMap: undefined;

  // Memories domain direct routes
  MemoryDashboard: undefined;
  MemoryList: undefined;
  AlbumList: undefined;
  AchievementList: undefined;
  QuotesLibrary: undefined;
  PhotoVault: undefined;
  MemoryDetails: { id: string };
  AlbumDetails: { id: string };
  AchievementDetails: { id: string };
  AddEditMemory: { id?: string };
  JournalEditor: { id?: string };
  ReflectionDashboard: undefined;
  JournalDashboard: undefined;

  // Personal domain direct routes
  PersonalDashboard: undefined;
  FamilyList: undefined;
  PersonDetails: { id: string };
  AddEditPerson: { id?: string };
  MedicalDashboard: undefined;
  MedicalRecordDetails: { id: string };
  AddEditMedical: { id?: string };
  RelationshipDashboard: undefined;
  EmergencyContacts: undefined;
  InsuranceDashboard: undefined;

  // Domain Stacks inside Home Tab to retain Navigation Bar
  TravelStack?: NavigatorScreenParams<TravelStackParamList>;
  VehicleStack?: NavigatorScreenParams<VehicleStackParamList>;
  DocumentStack?: NavigatorScreenParams<DocumentStackParamList>;
  BusinessStack?: NavigatorScreenParams<BusinessStackParamList>;
  EntertainmentStack?: NavigatorScreenParams<EntertainmentStackParamList>;
  FoodStack?: NavigatorScreenParams<FoodStackParamList>;
  ProductivityStack?: NavigatorScreenParams<PlannerStackParamList>;
  MemoriesStack?: NavigatorScreenParams<MemoriesStackParamList>;
  PersonalStack?: NavigatorScreenParams<PersonalStackParamList>;
  ExploreStack?: NavigatorScreenParams<ExploreStackParamList>;
};

export type AssistantStackParamList = {
  ConversationScreen: undefined;
};

export type PlannerStackParamList = {
  PlannerScreen: undefined;
};

export type MemoriesStackParamList = {
  MemoryDashboard: undefined;
  MemoryList: undefined;
  AlbumList: undefined;
  AchievementList: undefined;
  QuotesLibrary: undefined;
  PhotoVault: undefined;
  MemoryDetails: { id: string };
  AlbumDetails: { id: string };
  AchievementDetails: { id: string };
  AddEditMemory: { id?: string };
  JournalEditor: { id?: string };
  ReflectionDashboard: undefined;
  JournalDashboard: undefined;
};

export type TravelStackParamList = {
  TravelDashboard: undefined;
  TripList: undefined;
  TripDetails: { id: string };
  AddEditTrip: { id?: string };
  BucketList: undefined;
  Places: undefined;
  VisitedPlaces: undefined;
  PlaceDetails: { id: string };
  PlaceSearch: undefined;
  ItineraryPlanner: { tripId: string };
  TripItinerary: { tripId?: string; id?: string } | undefined;
  TravelStatistics: undefined;
};

export type VehicleStackParamList = {
  VehicleDashboard: undefined;
  VehicleList: undefined;
  VehicleDetails: { id: string };
  AddEditVehicle: { id?: string };
  ServiceHistory: undefined;
  VehicleServiceMaintenance?: { vehicleId?: string };
  FuelHistory: undefined;
  RepairHistory?: { vehicleId?: string };
  PollutionCertificates: undefined;
  VehicleDocuments: undefined;
  VehicleInsurance?: { vehicleId?: string };
  VehicleExpenses?: { vehicleId?: string };
  Challans: undefined;
  VehicleAnalytics: undefined;
};

export type DocumentStackParamList = {
  DocumentDashboard: undefined;
  DocumentList: undefined;
  DocumentDetails: { id: string };
  UploadDocument: { id?: string };
  Categories: undefined;
  Tags: undefined;
  DocumentAnalytics: undefined;
  ExpiryCenter: undefined;
};

export type BusinessStackParamList = {
  BusinessDashboard: undefined;
  CompanyList: undefined;
  CompanyDetails: { id: string };
  AddEditCompany: { id?: string };
  ProjectList: undefined;
  ProjectDetails: { id: string };
  AddEditProject: { id?: string };
  IdeaList: undefined;
  IdeaDetails: { id: string };
  AddEditIdea: { id?: string };
  ClientList: undefined;
  ClientDetails: { id: string };
  AddEditClient: { id?: string };
  MeetingCalendar: undefined;
  MeetingDetails: { id: string };
  AddEditMeeting: { id?: string };
  BusinessAnalytics: undefined;
};

export type EntertainmentStackParamList = {
  EntertainmentDashboard: undefined;
  MediaLibrary: undefined;
  MediaDetails: { id: string };
  AddEditMedia: { id?: string };
  Favorites: undefined;
  ContinueWatching: undefined;
  ContinueReading: undefined;
  ContinueListening: undefined;
  Statistics: undefined;
};

export type FoodStackParamList = {
  FoodDashboard: undefined;
  FoodLibrary: undefined;
  FoodDetails: { id: string };
  AddEditFood: { id?: string };
  ExperienceDetails: { id: string };
  AddEditExperience: { id?: string };
  Wishlist: undefined;
  Favorites: undefined;
  FoodMap: undefined;
  Statistics: undefined;
};

export type ExploreStackParamList = {
  ExploreScreen: undefined;
};

export type PersonalStackParamList = {
  PersonalDashboard: undefined;
  FamilyList: undefined;
  PersonDetails: { id: string };
  AddEditPerson: { id?: string };
  MedicalDashboard: undefined;
  MedicalRecordDetails: { id: string };
  AddEditMedical: { id?: string };
  RelationshipDashboard: undefined;
  EmergencyContacts: undefined;
  InsuranceDashboard: undefined;
};

export type SearchStackParamList = {
  GlobalSearchHome: undefined;
  SearchResults: { query: string };
  SearchFilters: undefined;
};

export type SettingsStackParamList = {
  SettingsScreen: undefined;
  AccountScreen: undefined;
  PersonalizationDashboard: undefined;
  WorkspaceCreateScreen: undefined;
  WorkspaceMembersScreen: undefined;
  WorkspaceSettingsScreen: undefined;
  SecurityDashboardScreen: undefined;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  AITab: NavigatorScreenParams<AssistantStackParamList>;
  AddTab: undefined;
  SearchTab: NavigatorScreenParams<SearchStackParamList>;
  ProfileTab: NavigatorScreenParams<SettingsStackParamList>;
};

export type RootNavigationParamList = {
  Auth: NavigatorScreenParams<AuthNavigationParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;

  // Secondary Domain Stacks
  TravelStack: NavigatorScreenParams<TravelStackParamList>;
  VehicleStack: NavigatorScreenParams<VehicleStackParamList>;
  DocumentStack: NavigatorScreenParams<DocumentStackParamList>;
  BusinessStack: NavigatorScreenParams<BusinessStackParamList>;
  EntertainmentStack: NavigatorScreenParams<EntertainmentStackParamList>;
  FoodStack: NavigatorScreenParams<FoodStackParamList>;
  ProductivityStack: NavigatorScreenParams<PlannerStackParamList>;
  MemoriesStack: NavigatorScreenParams<MemoriesStackParamList>;
  PersonalStack: NavigatorScreenParams<PersonalStackParamList>;
  SearchStack: NavigatorScreenParams<SearchStackParamList>;
  SettingsStack: NavigatorScreenParams<SettingsStackParamList>;
  ExploreStack: NavigatorScreenParams<ExploreStackParamList>;

  // Standalone Secondary Screens & Routes
  ActivityFeedScreen: undefined;
  RecentlyViewedScreen: undefined;
  FavoritesScreen: undefined;
  SecurityDashboardScreen: undefined;
  WorkflowExecutionDetailsScreen: { id?: string } | undefined;
  TimelineHomeScreen: undefined;
  SyncDashboardScreen: undefined;
  IntelligenceScreen: undefined;
};
