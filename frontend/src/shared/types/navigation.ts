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
  VisitedPlaces: undefined;
  PlaceDetails: { id: string };
  PlaceSearch: undefined;
  ItineraryPlanner: { tripId: string };
  TravelStatistics: undefined;
};

export type VehicleStackParamList = {
  VehicleDashboard: undefined;
  VehicleList: undefined;
  VehicleDetails: { id: string };
  AddEditVehicle: { id?: string };
  ServiceHistory: undefined;
  FuelHistory: undefined;
  RepairHistory: undefined;
  PollutionCertificates: undefined;
  VehicleDocuments: undefined;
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

export type SettingsStackParamList = {
  SettingsScreen: undefined;
  PersonalizationDashboard: undefined;
  WorkspaceCreateScreen: undefined;
  WorkspaceMembersScreen: undefined;
  WorkspaceSettingsScreen: undefined;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  PlannerTab: NavigatorScreenParams<PlannerStackParamList>;
  QuickAdd: undefined;
  PersonalTab: NavigatorScreenParams<PersonalStackParamList>;
  MemoriesTab: NavigatorScreenParams<MemoriesStackParamList>;
  TravelTab: NavigatorScreenParams<TravelStackParamList>;
  VehicleTab: NavigatorScreenParams<VehicleStackParamList>;
  DocumentTab: NavigatorScreenParams<DocumentStackParamList>;
  BusinessTab: NavigatorScreenParams<BusinessStackParamList>;
  EntertainmentTab: NavigatorScreenParams<EntertainmentStackParamList>;
  FoodTab: NavigatorScreenParams<FoodStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};

export type RootNavigationParamList = {
  Auth: NavigatorScreenParams<AuthNavigationParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};
