# LifeOS — Complete Frontend Screen & UI Architecture Inventory

**Date**: August 2026  
**Audience**: UI/UX Architecture, Product Engineering, AI UI Designers  
**Scope**: Complete inventory of all screens, routes, components, state stores, navigation layouts, and UI surfaces currently implemented in `frontend/`.

---

## 1. Executive Summary

The LifeOS frontend is a **React Native / Expo SDK 54** application configured for multi-platform delivery (Android, iOS, Web) utilizing **TypeScript 5.9**, **NativeWind 4.2 (Tailwind CSS)**, **Zustand 5**, **React Query (@tanstack/react-query 5)**, **React Navigation 7** (`@react-navigation/native-stack`, `@react-navigation/bottom-tabs`), and **React Native MMKV / AsyncStorage** adapters.

The application functions as a **Personal Operating System** for a single primary user across **23 integrated domains**, organized hierarchically around a central **LifeOS Command Center**, domain-specific navigation stacks, modal sheets (Quick Add, Quick Capture), global search, proactive AI assistance, timeline feeds, activity tracking, sync resilience, and tenant-isolated workspaces.

---

## 2. Frontend Directory Structure

```
frontend/
├── App.tsx                                # Root Application Component (GestureHandler, Redux, ReactQuery, Theme, Auth, Toast)
├── index.ts                               # Metro entry point (registerRootComponent)
├── app.json                               # Expo project configuration (Expo SDK 54, newArchEnabled: true)
├── babel.config.js                        # Babel compiler configuration (NativeWind)
├── metro.config.js                        # Metro bundler resolver with Node buffer polyfills
├── package.json                           # Frontend package manifest & dependencies
├── tsconfig.json                          # TypeScript compiler settings
├── tailwind.config.js                     # Tailwind CSS tokens & configurations
└── src/
    ├── app.d.ts                           # Global ambient TypeScript definitions
    ├── global.css                         # NativeWind global Tailwind utility classes
    ├── core/                              # Core OS infrastructure & cross-cutting singletons
    │   ├── api/                           # Axios HTTP client, request/response interceptors, auth headers
    │   ├── auth/                          # AuthProvider, AuthContext, token storage, login/logout lifecycle
    │   ├── capture/                       # QuickCaptureStore (1-tap tasks, expenses, memories), QuickCaptureModal
    │   ├── feedback/                      # FeedbackPreferenceStore (dismissals, score penalties)
    │   ├── history/                       # RecentlyViewedStore (LRU audit trail, workspace-scoped)
    │   ├── intelligence/                  # PersonalIntelligenceStore (state model, daily plan, proactive signals)
    │   ├── storage/                       # StorageAdapter (cross-platform persistent key-value abstraction)
    │   ├── system/                        # SystemStatusStore (runtime metrics, memory, throughput)
    │   └── workspace/                     # ActiveWorkspaceStore (tenant context switcher, cache invalidator)
    ├── navigation/                        # Application routing & navigation graph
    │   ├── AuthStack.tsx                  # Public authentication navigator
    │   ├── MainTabs.tsx                   # Primary 12-tab bottom navigation bar + Quick Add FAB
    │   ├── RootNavigator.tsx              # Root switch navigator (Auth vs Main vs Onboarding flow)
    │   ├── screens/                       # Top-level standalone screens (ExploreScreen)
    │   └── stacks/                        # Top-level standalone stacks (ExploreStack)
    ├── modules/                           # 28 Domain & Feature Modules
    │   ├── activity/                      # ActivityFeedScreen, RecentlyViewedScreen, audit trail components
    │   ├── assistant/                     # ConversationScreen, AI AssistantMessage, context inspector
    │   ├── auth/                          # LoginScreen, authentication forms & validators
    │   ├── business/                      # Companies, Projects, Ideas, Clients, Meetings, Analytics (18 screens)
    │   ├── dashboard/                     # LifeOSCommandCenterScreen, HomeScreen, 15 specialized dashboard widgets
    │   ├── documents/                     # DocumentLibraryScreen, UploadDocument, Categories, Tags, Expiry (9 screens)
    │   ├── entertainment/                 # MediaLibraryScreen, MediaDetails, Form, Favorites, Watchlist (8 screens)
    │   ├── favorites/                     # FavoritesScreen (universal starred entity manager)
    │   ├── finance/                       # FinanceDashboardScreen, Payments, Lent, Borrowed, Analytics (6 screens)
    │   ├── food/                          # FoodLibraryScreen, Details, Form, ExperienceDetails, Wishlist (10 screens)
    │   ├── graph/                         # EntityConnectionsSection, RelatedEntitiesCard, GraphConnectionList
    │   ├── intelligence/                  # IntelligenceScreen (proactive recommendations, temporal insights)
    │   ├── lifecycle/                     # Entity lifecycle, soft delete, archive, restore hooks & dialogs
    │   ├── memories/                      # MemoryDashboardScreen, Albums, Achievements, Journal, Reflection (14 screens)
    │   ├── notifications/                 # NotificationCenterScreen, NotificationCard, NotificationBadge
    │   ├── onboarding/                    # OnboardingScreen (wizard questionnaire & persona setup)
    │   ├── personal/                      # PersonalDashboardScreen, Family, Medical, Relationships, Insurance (11 screens)
    │   ├── personalization/               # PersonalizationDashboardScreen, affinity weights, toggles
    │   ├── productivity/                  # ProductivityDashboardScreen, Tasks, Calendar, Events, Routines, Birthdays (6 screens)
    │   ├── search/                        # SearchHomeScreen, SearchResultsScreen, Diagnostics, DeveloperSearch (6 screens)
    │   ├── security/                      # SecurityDashboardScreen, ApiKeyCard, SessionCard, HealthCard
    │   ├── settings/                      # SettingsScreen, account preferences, data management
    │   ├── sync/                          # SyncScreens (Dashboard, Conflicts, Diagnostics, Queue), OfflineBanner
    │   ├── timeline/                      # TimelineScreens (HomeScreen, DetailsScreen, DayOverview)
    │   ├── travel/                        # TravelDashboardScreen, TripList, TripDetails, BucketList, Itinerary (11 screens)
    │   ├── vehicle/                       # VehicleDashboardScreen, VehicleList, Details, Service, Fuel, Challans (12 screens)
    │   ├── workflows/                     # WorkflowScreens (Dashboard, List, Builder), WorkflowExecutionDetailsScreen (2 screens)
    │   └── workspaces/                    # WorkspaceCreateScreen, WorkspaceMembersScreen, WorkspaceSettingsScreen (3 screens)
    ├── shared/                            # Universal design system & reusable components
    │   ├── api/                           # TanStack Query queryClient instance & query defaults
    │   ├── components/                    # Reusable UI component catalog (Forms, Cards, Feedback, Overlays)
    │   ├── hooks/                         # Custom hooks (useUnsavedChanges, useDebounce, useNetwork)
    │   ├── types/                         # Global TypeScript navigation & entity typings
    │   └── utils/                         # DashboardPersonalizationOrder, formatting, date helpers
    ├── store/                             # Legacy Redux Toolkit store shell (`store/index.ts`)
    └── theme/                             # Theming engine, dark/light palettes, typography, spacing, radius, shadows
```

---

## 3. Complete Route Inventory

The following table documents every route currently defined in React Navigation stack and tab navigators across the codebase:

| # | Route | Screen/Page Component | Access | Dynamic Params | Parent Navigator / Stack | Status |
|---|---|---|---|---|---|---|
| 1 | `Auth` | `AuthStack` | Public | None | `RootNavigator` | COMPLETE |
| 2 | `Login` | `LoginScreen` | Public | None | `AuthStack` | COMPLETE |
| 3 | `Onboarding` | `OnboardingScreen` | Protected (1st run) | None | `RootNavigator` (conditional gate) | COMPLETE |
| 4 | `Main` | `MainTabs` | Protected | None | `RootNavigator` | COMPLETE |
| 5 | `HomeTab` | `HomeStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 6 | `HomeScreen` | `LifeOSCommandCenterScreen` | Protected | None | `HomeStack` (Initial Route) | COMPLETE |
| 7 | `FinanceDashboard` | `FinanceDashboardScreen` | Protected | None | `HomeStack` | COMPLETE |
| 8 | `PaymentList` | `PaymentListScreen` | Protected | None | `HomeStack` | COMPLETE |
| 9 | `MoneyLentList` | `MoneyLentListScreen` | Protected | None | `HomeStack` | COMPLETE |
| 10 | `MoneyBorrowedList` | `MoneyBorrowedListScreen` | Protected | None | `HomeStack` | COMPLETE |
| 11 | `AddEditPayment` | `AddEditPaymentScreen` | Protected | `payment?: Payment` | `HomeStack` | COMPLETE |
| 12 | `FinanceAnalytics` | `FinanceAnalyticsScreen` | Protected | None | `HomeStack` | COMPLETE |
| 13 | `AssistantScreen` | `ConversationScreen` | Protected | None | `HomeStack` | COMPLETE |
| 14 | `NotificationCenter` | `NotificationCenterScreen` | Protected | None | `HomeStack` | COMPLETE |
| 15 | `WorkspaceCreateScreen` | `WorkspaceCreateScreen` | Protected | None | `HomeStack` / `SettingsStack` | COMPLETE |
| 16 | `WorkspaceMembersScreen` | `WorkspaceMembersScreen` | Protected | None | `HomeStack` / `SettingsStack` | COMPLETE |
| 17 | `WorkspaceSettingsScreen`| `WorkspaceSettingsScreen`| Protected | None | `HomeStack` / `SettingsStack` | COMPLETE |
| 18 | `PlannerTab` | `ProductivityStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 19 | `PlannerScreen` | `ProductivityDashboardScreen` | Protected | None | `ProductivityStack` | COMPLETE |
| 20 | `QuickAdd` | `DummyQuickAdd` (Modal Trigger) | Protected | None | `MainTabs` (Bottom Tab FAB) | COMPLETE |
| 21 | `PersonalTab` | `PersonalStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 22 | `PersonalDashboard` | `PersonalDashboardScreen` | Protected | None | `PersonalStack` | COMPLETE |
| 23 | `FamilyList` | `FamilyListScreen` | Protected | None | `PersonalStack` | COMPLETE |
| 24 | `PersonDetails` | `PersonDetailsScreen` | Protected | `{ id: string }` | `PersonalStack` | COMPLETE |
| 25 | `AddEditPerson` | `PersonFormScreen` | Protected | `{ id?: string }` | `PersonalStack` | COMPLETE |
| 26 | `MedicalDashboard` | `MedicalDashboardScreen` | Protected | None | `PersonalStack` | COMPLETE |
| 27 | `MedicalRecordDetails` | `MedicalRecordDetailsScreen` | Protected | `{ id: string }` | `PersonalStack` | COMPLETE |
| 28 | `AddEditMedical` | `MedicalRecordFormScreen` | Protected | `{ id?: string }` | `PersonalStack` | COMPLETE |
| 29 | `RelationshipDashboard` | `RelationshipDashboardScreen` | Protected | None | `PersonalStack` | COMPLETE |
| 30 | `EmergencyContacts` | `EmergencyContactsScreen` | Protected | None | `PersonalStack` | COMPLETE |
| 31 | `InsuranceDashboard` | `InsuranceDashboardScreen` | Protected | None | `PersonalStack` | COMPLETE |
| 32 | `MemoriesTab` | `MemoriesStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 33 | `MemoryDashboard` | `MemoryDashboardScreen` | Protected | None | `MemoriesStack` | COMPLETE |
| 34 | `MemoryList` | `MemoryListScreen` | Protected | None | `MemoriesStack` | COMPLETE |
| 35 | `AlbumList` | `AlbumListScreen` | Protected | None | `MemoriesStack` | COMPLETE |
| 36 | `AlbumDetails` | `AlbumDetailsScreen` | Protected | `{ id: string }` | `MemoriesStack` | COMPLETE |
| 37 | `AchievementList` | `AchievementListScreen` | Protected | None | `MemoriesStack` | COMPLETE |
| 38 | `AchievementDetails` | `AchievementDetailsScreen` | Protected | `{ id: string }` | `MemoriesStack` | COMPLETE |
| 39 | `QuotesLibrary` | `QuotesLibraryScreen` | Protected | None | `MemoriesStack` | COMPLETE |
| 40 | `PhotoVault` | `PhotoVaultScreen` | Protected | None | `MemoriesStack` | COMPLETE |
| 41 | `MemoryDetails` | `MemoryDetailsScreen` | Protected | `{ id: string }` | `MemoriesStack` | COMPLETE |
| 42 | `AddEditMemory` | `MemoryFormScreen` | Protected | `{ id?: string }` | `MemoriesStack` | COMPLETE |
| 43 | `JournalEditor` | `JournalEditorScreen` | Protected | `{ id?: string }` | `MemoriesStack` | COMPLETE |
| 44 | `ReflectionDashboard` | `ReflectionDashboardScreen` | Protected | None | `MemoriesStack` | COMPLETE |
| 45 | `JournalDashboard` | `JournalDashboardScreen` | Protected | None | `MemoriesStack` | COMPLETE |
| 46 | `TravelTab` | `TravelStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 47 | `TravelDashboard` | `TravelDashboardScreen` | Protected | None | `TravelStack` | COMPLETE |
| 48 | `TripList` | `TripListScreen` | Protected | None | `TravelStack` | COMPLETE |
| 49 | `TripDetails` | `TripDetailsScreen` | Protected | `{ id: string }` | `TravelStack` | COMPLETE |
| 50 | `AddEditTrip` | `TripFormScreen` | Protected | `{ id?: string }` | `TravelStack` | COMPLETE |
| 51 | `BucketList` | `TravelBucketListScreen` | Protected | None | `TravelStack` | COMPLETE |
| 52 | `VisitedPlaces` | `VisitedPlacesScreen` | Protected | None | `TravelStack` | COMPLETE |
| 53 | `PlaceDetails` | `PlaceDetailsScreen` | Protected | `{ id: string }` | `TravelStack` | COMPLETE |
| 54 | `PlaceSearch` | `PlaceSearchScreen` | Protected | None | `TravelStack` | COMPLETE |
| 55 | `ItineraryPlanner` | `ItineraryPlannerScreen` | Protected | `{ tripId: string }` | `TravelStack` | COMPLETE |
| 56 | `TravelStatistics` | `TravelStatisticsScreen` | Protected | None | `TravelStack` | COMPLETE |
| 57 | `VehicleTab` | `VehicleStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 58 | `VehicleDashboard` | `VehicleDashboardScreen` | Protected | None | `VehicleStack` | COMPLETE |
| 59 | `VehicleList` | `VehicleListScreen` | Protected | None | `VehicleStack` | COMPLETE |
| 60 | `VehicleDetails` | `VehicleDetailsScreen` | Protected | `{ id: string }` | `VehicleStack` | COMPLETE |
| 61 | `AddEditVehicle` | `VehicleFormScreen` | Protected | `{ id?: string }` | `VehicleStack` | COMPLETE |
| 62 | `ServiceHistory` | `ServiceHistoryScreen` | Protected | `{ vehicleId: string }` | `VehicleStack` | COMPLETE |
| 63 | `FuelHistory` | `FuelHistoryScreen` | Protected | `{ vehicleId: string }` | `VehicleStack` | COMPLETE |
| 64 | `RepairHistory` | `RepairHistoryScreen` | Protected | `{ vehicleId: string }` | `VehicleStack` | COMPLETE |
| 65 | `PollutionCertificates` | `PollutionCertificatesScreen` | Protected | `{ vehicleId: string }` | `VehicleStack` | COMPLETE |
| 66 | `VehicleDocuments` | `VehicleDocumentsScreen` | Protected | `{ vehicleId: string }` | `VehicleStack` | COMPLETE |
| 67 | `Challans` | `ChallansScreen` | Protected | `{ vehicleId: string }` | `VehicleStack` | COMPLETE |
| 68 | `VehicleAnalytics` | `VehicleAnalyticsScreen` | Protected | None | `VehicleStack` | COMPLETE |
| 69 | `DocumentTab` | `DocumentStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 70 | `DocumentDashboard` | `DocumentDashboardScreen` | Protected | None | `DocumentStack` | COMPLETE |
| 71 | `DocumentList` | `DocumentLibraryScreen` | Protected | None | `DocumentStack` | COMPLETE |
| 72 | `DocumentDetails` | `DocumentDetailsScreen` | Protected | `{ id: string }` | `DocumentStack` | COMPLETE |
| 73 | `UploadDocument` | `DocumentFormScreen` | Protected | `{ id?: string }` | `DocumentStack` | COMPLETE |
| 74 | `Categories` | `DocumentCategoriesScreen` | Protected | None | `DocumentStack` | COMPLETE |
| 75 | `Tags` | `DocumentTagsScreen` | Protected | None | `DocumentStack` | COMPLETE |
| 76 | `DocumentAnalytics` | `DocumentAnalyticsScreen` | Protected | None | `DocumentStack` | COMPLETE |
| 77 | `ExpiryCenter` | `ExpiryCenterScreen` | Protected | None | `DocumentStack` | COMPLETE |
| 78 | `BusinessTab` | `BusinessStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 79 | `BusinessDashboard` | `BusinessDashboardScreen` | Protected | None | `BusinessStack` | COMPLETE |
| 80 | `CompanyList` | `CompanyListScreen` | Protected | None | `BusinessStack` | COMPLETE |
| 81 | `CompanyDetails` | `CompanyDetailsScreen` | Protected | `{ id: string }` | `BusinessStack` | COMPLETE |
| 82 | `AddEditCompany` | `CompanyFormScreen` | Protected | `{ id?: string }` | `BusinessStack` | COMPLETE |
| 83 | `ProjectList` | `ProjectListScreen` | Protected | None | `BusinessStack` | COMPLETE |
| 84 | `ProjectDetails` | `ProjectDetailsScreen` | Protected | `{ id: string }` | `BusinessStack` | COMPLETE |
| 85 | `AddEditProject` | `ProjectFormScreen` | Protected | `{ id?: string }` | `BusinessStack` | COMPLETE |
| 86 | `IdeaList` | `IdeaListScreen` | Protected | None | `BusinessStack` | COMPLETE |
| 87 | `IdeaDetails` | `IdeaDetailsScreen` | Protected | `{ id: string }` | `BusinessStack` | COMPLETE |
| 88 | `AddEditIdea` | `IdeaFormScreen` | Protected | `{ id?: string }` | `BusinessStack` | COMPLETE |
| 89 | `ClientList` | `ClientListScreen` | Protected | None | `BusinessStack` | COMPLETE |
| 90 | `ClientDetails` | `ClientDetailsScreen` | Protected | `{ id: string }` | `BusinessStack` | COMPLETE |
| 91 | `AddEditClient` | `ClientFormScreen` | Protected | `{ id?: string }` | `BusinessStack` | COMPLETE |
| 92 | `MeetingCalendar` | `MeetingCalendarScreen` | Protected | None | `BusinessStack` | COMPLETE |
| 93 | `MeetingDetails` | `MeetingDetailsScreen` | Protected | `{ id: string }` | `BusinessStack` | COMPLETE |
| 94 | `AddEditMeeting` | `MeetingFormScreen` | Protected | `{ id?: string }` | `BusinessStack` | COMPLETE |
| 95 | `BusinessAnalytics` | `BusinessAnalyticsScreen` | Protected | None | `BusinessStack` | COMPLETE |
| 96 | `EntertainmentTab` | `EntertainmentStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 97 | `EntertainmentDashboard`| `EntertainmentDashboardScreen`| Protected | None | `EntertainmentStack` | COMPLETE |
| 98 | `MediaLibrary` | `MediaLibraryScreen` | Protected | None | `EntertainmentStack` | COMPLETE |
| 99 | `MediaDetails` | `MediaDetailsScreen` | Protected | `{ id: string }` | `EntertainmentStack` | COMPLETE |
| 100| `AddEditMedia` | `MediaFormScreen` | Protected | `{ id?: string }` | `EntertainmentStack` | COMPLETE |
| 101| `Favorites` | `EntertainmentFavoritesScreen` | Protected | None | `EntertainmentStack` | COMPLETE |
| 102| `ContinueWatching` | `ContinueWatchingScreen` | Protected | None | `EntertainmentStack` | COMPLETE |
| 103| `ContinueReading` | `ContinueWatchingScreen` | Protected | None | `EntertainmentStack` (Reused) | COMPLETE |
| 104| `ContinueListening` | `ContinueWatchingScreen` | Protected | None | `EntertainmentStack` (Reused) | COMPLETE |
| 105| `Statistics` | `EntertainmentStatisticsScreen` | Protected | None | `EntertainmentStack` | COMPLETE |
| 106| `FoodTab` | `FoodStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 107| `FoodDashboard` | `FoodDashboardScreen` | Protected | None | `FoodStack` | COMPLETE |
| 108| `FoodLibrary` | `FoodLibraryScreen` | Protected | None | `FoodStack` | COMPLETE |
| 109| `FoodDetails` | `FoodDetailsScreen` | Protected | `{ id: string }` | `FoodStack` | COMPLETE |
| 110| `AddEditFood` | `FoodFormScreen` | Protected | `{ id?: string }` | `FoodStack` | COMPLETE |
| 111| `ExperienceDetails` | `ExperienceDetailsScreen` | Protected | `{ id: string }` | `FoodStack` | COMPLETE |
| 112| `AddEditExperience` | `ExperienceFormScreen` | Protected | `{ id?: string }` | `FoodStack` | COMPLETE |
| 113| `Wishlist` | `WishlistScreen` | Protected | None | `FoodStack` | COMPLETE |
| 114| `Favorites` | `FavoritesScreen` (Food) | Protected | None | `FoodStack` | COMPLETE |
| 115| `FoodMap` | `PlaceholderScreen` | Protected | None | `FoodStack` | PLACEHOLDER |
| 116| `Statistics` | `FoodStatisticsScreen` | Protected | None | `FoodStack` | COMPLETE |
| 117| `SettingsTab` | `SettingsStack` | Protected | None | `MainTabs` (Bottom Tab) | COMPLETE |
| 118| `SettingsScreen` | `SettingsScreen` | Protected | None | `SettingsStack` | COMPLETE |
| 119| `PersonalizationDashboard`| `PersonalizationDashboardScreen`| Protected| None | `SettingsStack` | COMPLETE |
| 120| `GlobalSearchHome` | `SearchHomeScreen` | Protected | None | `SearchStack` | COMPLETE |
| 121| `SearchResults` | `PlaceholderScreen` | Protected | `{ query: string }` | `SearchStack` | PLACEHOLDER |
| 122| `SearchFilters` | `PlaceholderScreen` | Protected | None | `SearchStack` | PLACEHOLDER |
| 123| `ExploreScreen` | `ExploreScreen` | Protected | None | `ExploreStack` | ORPHANED |

---

## 4. Complete Screen Inventory

Master classification of every screen file in `frontend/src/`:

| # | Screen Name | File Path | Route | Domain | Purpose | Main Actions | Status |
|---|---|---|---|---|---|---|---|
| 1 | `LoginScreen` | `src/modules/auth/screens/LoginScreen.tsx` | `Login` | Auth | User authentication & credential entry | Enter email/password, Sign in, Error feedback | COMPLETE |
| 2 | `OnboardingScreen` | `src/modules/onboarding/screens/OnboardingScreen.tsx` | `Onboarding` | Onboarding | First-time setup wizard & preference selection | Step wizard, Select archetype, Complete setup | COMPLETE |
| 3 | `LifeOSCommandCenterScreen` | `src/modules/dashboard/screens/LifeOSCommandCenterScreen.tsx` | `HomeScreen` | Command Center | Central daily operating hub & proactive widgets | Switch workspace, Quick action, Pull-to-refresh | COMPLETE |
| 4 | `HomeScreen` (Legacy) | `src/modules/dashboard/screens/HomeScreen.tsx` | N/A | Command Center | Legacy initial dashboard placeholder | View overview metrics | ORPHANED |
| 5 | `ProductivityDashboardScreen` | `src/modules/productivity/screens/ProductivityDashboardScreen.tsx` | `PlannerScreen` | Productivity | Task and calendar planner orchestrator | Switch view (Tasks, Calendar, Routines, Events) | COMPLETE |
| 6 | `TaskListScreen` | `src/modules/productivity/screens/TaskListScreen.tsx` | N/A (Subview) | Productivity | Task checklist with priority filters & status toggle | Add task, Toggle complete, Filter priority | COMPLETE |
| 7 | `CalendarScreen` | `src/modules/productivity/screens/CalendarScreen.tsx` | N/A (Subview) | Productivity | Month/week calendar view of scheduled events | Select date, View day schedule | COMPLETE |
| 8 | `EventsScreen` | `src/modules/productivity/screens/EventsScreen.tsx` | N/A (Subview) | Productivity | Upcoming agenda events list | Add event, Delete event | COMPLETE |
| 9 | `RoutineScreen` | `src/modules/productivity/screens/RoutineScreen.tsx` | N/A (Subview) | Productivity | Daily & recurring habit/routine tracking | Toggle routine execution, Create routine | COMPLETE |
| 10 | `BirthdayListScreen` | `src/modules/productivity/screens/BirthdayListScreen.tsx` | N/A (Subview) | Productivity | Upcoming birthdays & gift reminder tracker | Add birthday, View days remaining | COMPLETE |
| 11 | `FinanceDashboardScreen` | `src/modules/finance/screens/FinanceDashboardScreen.tsx` | `FinanceDashboard` | Finance | Overview of net cash flow, balance, and quick links | Navigate to lent/borrowed/payments/analytics | COMPLETE |
| 12 | `PaymentListScreen` | `src/modules/finance/screens/PaymentListScreen.tsx` | `PaymentList` | Finance | Logged transaction ledger with status filters | View transactions, Filter type, Create payment | COMPLETE |
| 13 | `MoneyLentListScreen` | `src/modules/finance/screens/MoneyLentListScreen.tsx` | `MoneyLentList` | Finance | Outstanding receivables & lent money tracking | View debtors, Mark settled, Log lent record | COMPLETE |
| 14 | `MoneyBorrowedListScreen` | `src/modules/finance/screens/MoneyBorrowedListScreen.tsx` | `MoneyBorrowedList` | Finance | Outstanding debts & borrowed money tracker | View creditors, Mark repaid, Log debt | COMPLETE |
| 15 | `AddEditPaymentScreen` | `src/modules/finance/screens/AddEditPaymentScreen.tsx` | `AddEditPayment` | Finance | Transaction creation & modification form | Validate input, Select category, Submit | COMPLETE |
| 16 | `FinanceAnalyticsScreen` | `src/modules/finance/screens/FinanceAnalyticsScreen.tsx` | `FinanceAnalytics` | Finance | Spending trends, expense categories, bar charts | View monthly comparison, Expense breakdown | COMPLETE |
| 17 | `PersonalDashboardScreen` | `src/modules/personal/screens/PersonalDashboardScreen.tsx` | `PersonalDashboard` | Personal | Central personal hub for family, health & contacts | Access sub-hubs (Family, Health, Emergency) | COMPLETE |
| 18 | `FamilyListScreen` | `src/modules/personal/screens/FamilyListScreen.tsx` | `FamilyList` | Personal | Directory of family members & key relationships | View family members, Add person | COMPLETE |
| 19 | `PersonDetailsScreen` | `src/modules/personal/screens/PersonDetailsScreen.tsx` | `PersonDetails` | Personal | Comprehensive profile of a contact/family member | View bio, relationship timeline, Edit, Delete | COMPLETE |
| 20 | `PersonFormScreen` | `src/modules/personal/screens/PersonFormScreen.tsx` | `AddEditPerson` | Personal | Contact creation & editing form | Enter details, select relationship, Save | COMPLETE |
| 21 | `MedicalDashboardScreen` | `src/modules/personal/screens/MedicalDashboardScreen.tsx` | `MedicalDashboard` | Personal | Health summary, prescriptions, vitals, records | Add medical record, View health timeline | COMPLETE |
| 22 | `MedicalRecordDetailsScreen` | `src/modules/personal/screens/MedicalRecordDetailsScreen.tsx` | `MedicalRecordDetails` | Personal | Deep view of medical exam, prescription, doctor report | Edit record, Delete record, View attachment | COMPLETE |
| 23 | `MedicalRecordFormScreen` | `src/modules/personal/screens/MedicalRecordFormScreen.tsx` | `AddEditMedical` | Personal | Medical record entry & attachment upload | Input diagnosis, date, doctor, Save | COMPLETE |
| 24 | `RelationshipDashboardScreen`| `src/modules/personal/screens/RelationshipDashboardScreen.tsx`| `RelationshipDashboard`| Personal | Relationship health, follow-up cadence, check-ins | Log interaction, Schedule follow-up | COMPLETE |
| 25 | `EmergencyContactsScreen` | `src/modules/personal/screens/EmergencyContactsScreen.tsx` | `EmergencyContacts` | Personal | Fast-access emergency contact cards with dial links | One-tap phone dial, SMS trigger, Edit contact | COMPLETE |
| 26 | `InsuranceDashboardScreen` | `src/modules/personal/screens/InsuranceDashboardScreen.tsx` | `InsuranceDashboard` | Personal | Policy management, renewal reminders, coverage cards | View policies, Track renewal dates | COMPLETE |
| 27 | `MemoryDashboardScreen` | `src/modules/memories/screens/MemoryDashboardScreen.tsx` | `MemoryDashboard` | Memories | Life reflections, photo albums, achievements hub | Quick capture memory, Navigate sub-views | COMPLETE |
| 28 | `MemoryListScreen` | `src/modules/memories/screens/MemoryListScreen.tsx` | `MemoryList` | Memories | Chronological timeline of journal & life memories | Filter by mood/tags, Read reflection | COMPLETE |
| 29 | `AlbumListScreen` | `src/modules/memories/screens/AlbumListScreen.tsx` | `AlbumList` | Memories | Photo album collections with media counts | Create album, Open album details | COMPLETE |
| 30 | `AlbumDetailsScreen` | `src/modules/memories/screens/AlbumDetailsScreen.tsx` | `AlbumDetails` | Memories | Photo gallery grid within an album | View full-screen image, Add photos | COMPLETE |
| 31 | `AchievementListScreen` | `src/modules/memories/screens/AchievementListScreen.tsx` | `AchievementList` | Memories | Life milestones & achievement trophy shelf | View unlocked achievements, Log milestone | COMPLETE |
| 32 | `AchievementDetailsScreen` | `src/modules/memories/screens/AchievementDetailsScreen.tsx` | `AchievementDetails` | Memories | In-depth milestone view with date & story | Edit achievement, Share reflection | COMPLETE |
| 33 | `QuotesLibraryScreen` | `src/modules/memories/screens/QuotesLibraryScreen.tsx` | `QuotesLibrary` | Memories | Saved inspirational quotes & life mantras | Add quote, Copy text, Categorize | COMPLETE |
| 34 | `PhotoVaultScreen` | `src/modules/memories/screens/PhotoVaultScreen.tsx` | `PhotoVault` | Memories | Encrypted/private photo storage browser | Upload photo, View private gallery | COMPLETE |
| 35 | `MemoryDetailsScreen` | `src/modules/memories/screens/MemoryDetailsScreen.tsx` | `MemoryDetails` | Memories | Full journal entry view with mood tags & attachments | Edit memory, Delete memory, Add comment | COMPLETE |
| 36 | `MemoryFormScreen` | `src/modules/memories/screens/MemoryFormScreen.tsx` | `AddEditMemory` | Memories | Rich memory editor with mood & tag picker | Write text, Pick mood, Upload photo, Save | COMPLETE |
| 37 | `JournalEditorScreen` | `src/modules/memories/screens/JournalEditorScreen.tsx` | `JournalEditor` | Memories | Dedicated long-form diary writing interface | Draft entry, Auto-save prompt, Save entry | COMPLETE |
| 38 | `ReflectionDashboardScreen` | `src/modules/memories/screens/ReflectionDashboardScreen.tsx` | `ReflectionDashboard` | Memories | Weekly/monthly reflection summaries & mood metrics | Review past entries, Answer reflection prompt | COMPLETE |
| 39 | `JournalDashboardScreen` | `src/modules/memories/screens/JournalDashboardScreen.tsx` | `JournalDashboard` | Memories | Journal calendar overview & entry streak tracker | View calendar entries, Start daily write | COMPLETE |
| 40 | `TravelDashboardScreen` | `src/modules/travel/screens/TravelDashboardScreen.tsx` | `TravelDashboard` | Travel | Active trips, upcoming itineraries, visited places | Add trip, Search places, Open bucket list | COMPLETE |
| 41 | `TripListScreen` | `src/modules/travel/screens/TripListScreen.tsx` | `TripList` | Travel | List of upcoming, active, and past voyages | Filter by status, Open trip details | COMPLETE |
| 42 | `TripDetailsScreen` | `src/modules/travel/screens/TripDetailsScreen.tsx` | `TripDetails` | Travel | Comprehensive itinerary, packing checklist, budget | View day plan, Manage checklist, Edit trip | COMPLETE |
| 43 | `TripFormScreen` | `src/modules/travel/screens/TripFormScreen.tsx` | `AddEditTrip` | Travel | Create or edit trip destination, dates, budget | Select dates, Enter destination, Submit | COMPLETE |
| 44 | `TravelBucketListScreen` | `src/modules/travel/screens/TravelBucketListScreen.tsx` | `BucketList` | Travel | Dream destination wishlist & target travel years | Add destination, Convert to active trip | COMPLETE |
| 45 | `VisitedPlacesScreen` | `src/modules/travel/screens/VisitedPlacesScreen.tsx` | `VisitedPlaces` | Travel | Archive of explored cities, countries, and landmarks | View visited history, Rate experience | COMPLETE |
| 46 | `PlaceDetailsScreen` | `src/modules/travel/screens/PlaceDetailsScreen.tsx` | `PlaceDetails` | Travel | Destination overview, maps, notes, attractions | Add to itinerary, Mark visited | COMPLETE |
| 47 | `PlaceSearchScreen` | `src/modules/travel/screens/PlaceSearchScreen.tsx` | `PlaceSearch` | Travel | Destination lookup & travel discovery | Search location, View place cards | COMPLETE |
| 48 | `ItineraryPlannerScreen` | `src/modules/travel/screens/ItineraryPlannerScreen.tsx` | `ItineraryPlanner` | Travel | Day-by-day activity and timeline schedule planner | Add day activity, Reorder itinerary, Save | COMPLETE |
| 49 | `TravelStatisticsScreen` | `src/modules/travel/screens/TravelStatisticsScreen.tsx` | `TravelStatistics` | Travel | Countries visited count, total distance, travel spend | View travel badges, Review annual stats | COMPLETE |
| 50 | `VehicleDashboardScreen` | `src/modules/vehicle/screens/VehicleDashboardScreen.tsx` | `VehicleDashboard` | Vehicle | Garage overview, active vehicles, urgent maintenance | View vehicle cards, Quick log fuel/service | COMPLETE |
| 51 | `VehicleListScreen` | `src/modules/vehicle/screens/VehicleListScreen.tsx` | `VehicleList` | Vehicle | List of all registered cars, bikes, and vehicles | Select vehicle, Add new vehicle | COMPLETE |
| 52 | `VehicleDetailsScreen` | `src/modules/vehicle/screens/VehicleDetailsScreen.tsx` | `VehicleDetails` | Vehicle | Odometer, specs, maintenance countdown, fuel logs | Open service log, View challans, Edit vehicle | COMPLETE |
| 53 | `VehicleFormScreen` | `src/modules/vehicle/screens/VehicleFormScreen.tsx` | `AddEditVehicle` | Vehicle | Add/edit vehicle VIN, make, model, year, license | Validate plate, Input mileage, Submit | COMPLETE |
| 54 | `ServiceHistoryScreen` | `src/modules/vehicle/screens/ServiceHistoryScreen.tsx` | `ServiceHistory` | Vehicle | Maintenance service records & upcoming service alerts | Add service entry, View invoice | COMPLETE |
| 55 | `FuelHistoryScreen` | `src/modules/vehicle/screens/FuelHistoryScreen.tsx` | `FuelHistory` | Vehicle | Fuel fill-up logs, mileage calculations, cost/km | Log refuel, Calculate efficiency | COMPLETE |
| 56 | `RepairHistoryScreen` | `src/modules/vehicle/screens/RepairHistoryScreen.tsx` | `RepairHistory` | Vehicle | Unscheduled repair history, parts replaced, costs | Log repair, Record mechanic notes | COMPLETE |
| 57 | `PollutionCertificatesScreen`| `src/modules/vehicle/screens/PollutionCertificatesScreen.tsx`| `PollutionCertificates`| Vehicle | PUC certificates, expiration countdown, renewal | Upload PUC cert, Set reminder | COMPLETE |
| 58 | `VehicleDocumentsScreen` | `src/modules/vehicle/screens/VehicleDocumentsScreen.tsx` | `VehicleDocuments` | Vehicle | Registration certificate (RC), insurance, permits | View document copies, Upload document | COMPLETE |
| 59 | `ChallansScreen` | `src/modules/vehicle/screens/ChallansScreen.tsx` | `Challans` | Vehicle | Traffic violation challans & payment status | View pending fines, Mark paid | COMPLETE |
| 60 | `VehicleAnalyticsScreen` | `src/modules/vehicle/screens/VehicleAnalyticsScreen.tsx` | `VehicleAnalytics` | Vehicle | Total cost of ownership, fuel consumption charts | View monthly vehicle expenses | COMPLETE |
| 61 | `DocumentDashboardScreen` | `src/modules/documents/screens/DocumentDashboardScreen.tsx` | `DocumentDashboard` | Documents | Document library hub, recent uploads, expiry alerts | Upload doc, Browse categories, View expiry | COMPLETE |
| 62 | `DocumentLibraryScreen` | `src/modules/documents/screens/DocumentLibraryScreen.tsx` | `DocumentList` | Documents | Full searchable document index with type filters | Search docs, Filter by folder, Open preview | COMPLETE |
| 63 | `DocumentDetailsScreen` | `src/modules/documents/screens/DocumentDetailsScreen.tsx` | `DocumentDetails` | Documents | Document metadata, tags, expiry date, viewer | Download doc, Edit tags, Delete document | COMPLETE |
| 64 | `DocumentFormScreen` | `src/modules/documents/screens/DocumentFormScreen.tsx` | `UploadDocument` | Documents | Document upload & metadata classification form | Select file, Pick category, Set expiry, Save | COMPLETE |
| 65 | `DocumentCategoriesScreen` | `src/modules/documents/screens/DocumentCategoriesScreen.tsx` | `Categories` | Documents | Document folders & taxonomy management | Create folder, Move documents | COMPLETE |
| 66 | `DocumentTagsScreen` | `src/modules/documents/screens/DocumentTagsScreen.tsx` | `Tags` | Documents | Custom document tagging system | Create tag, Filter by tag | COMPLETE |
| 67 | `DocumentAnalyticsScreen` | `src/modules/documents/screens/DocumentAnalyticsScreen.tsx` | `DocumentAnalytics` | Documents | Storage quota, category distribution, file types | View storage breakdown, Analyze usage | COMPLETE |
| 68 | `ExpiryCenterScreen` | `src/modules/documents/screens/ExpiryCenterScreen.tsx` | `ExpiryCenter` | Documents | Urgent document expirations (Passports, IDs, Visas) | Renew document, Dismiss reminder | COMPLETE |
| 69 | `BusinessDashboardScreen` | `src/modules/business/screens/BusinessDashboardScreen.tsx` | `BusinessDashboard` | Business | Companies, projects, clients, ideas overview | Quick navigate to sub-entities | COMPLETE |
| 70 | `CompanyListScreen` | `src/modules/business/screens/CompanyListScreen.tsx` | `CompanyList` | Business | List of owned/associated companies & ventures | Add company, View company stats | COMPLETE |
| 71 | `CompanyDetailsScreen` | `src/modules/business/screens/CompanyDetailsScreen.tsx` | `CompanyDetails` | Business | Company profile, registration info, linked projects | View projects, Edit company, Manage clients | COMPLETE |
| 72 | `CompanyFormScreen` | `src/modules/business/screens/CompanyFormScreen.tsx` | `AddEditCompany` | Business | Company creation & corporate details form | Enter tax ID, registration, Save | COMPLETE |
| 73 | `ProjectListScreen` | `src/modules/business/screens/ProjectListScreen.tsx` | `ProjectList` | Business | Project portfolio with progress & deadlines | Add project, Filter by status | COMPLETE |
| 74 | `ProjectDetailsScreen` | `src/modules/business/screens/ProjectDetailsScreen.tsx` | `ProjectDetails` | Business | Project tasks, milestone progress, linked meetings | Update status, Assign tasks, Edit project | COMPLETE |
| 75 | `ProjectFormScreen` | `src/modules/business/screens/ProjectFormScreen.tsx` | `AddEditProject` | Business | Project setup & milestone timeline builder | Enter deadline, budget, company, Save | COMPLETE |
| 76 | `IdeaListScreen` | `src/modules/business/screens/IdeaListScreen.tsx` | `IdeaList` | Business | Brainstorming idea bank & venture concepts | Add idea, Filter by viability stage | COMPLETE |
| 77 | `IdeaDetailsScreen` | `src/modules/business/screens/IdeaDetailsScreen.tsx` | `IdeaDetails` | Business | In-depth idea canvas, business model notes | Edit idea, Promote to active project | COMPLETE |
| 78 | `IdeaFormScreen` | `src/modules/business/screens/IdeaFormScreen.tsx` | `AddEditIdea` | Business | Rapid idea capture & evaluation form | Enter problem/solution, score viability, Save | COMPLETE |
| 79 | `ClientListScreen` | `src/modules/business/screens/ClientListScreen.tsx` | `ClientList` | Business | Client CRM directory with billing status | Add client, View active contracts | COMPLETE |
| 80 | `ClientDetailsScreen` | `src/modules/business/screens/ClientDetailsScreen.tsx` | `ClientDetails` | Business | Client contact card, past meetings, invoice totals | Log meeting, Send email, Edit client | COMPLETE |
| 81 | `ClientFormScreen` | `src/modules/business/screens/ClientFormScreen.tsx` | `AddEditClient` | Business | Client onboarding & rate card configuration | Enter company, email, hourly rate, Save | COMPLETE |
| 82 | `MeetingCalendarScreen` | `src/modules/business/screens/MeetingCalendarScreen.tsx` | `MeetingCalendar` | Business | Business meetings schedule & agendas | Schedule meeting, Open meeting minutes | COMPLETE |
| 83 | `MeetingDetailsScreen` | `src/modules/business/screens/MeetingDetailsScreen.tsx` | `MeetingDetails` | Business | Meeting agenda, action items, attendee notes | Log decisions, Add action items | COMPLETE |
| 84 | `MeetingFormScreen` | `src/modules/business/screens/MeetingFormScreen.tsx` | `AddEditMeeting` | Business | Meeting scheduling & participant invite form | Set time, link client/project, Save | COMPLETE |
| 85 | `BusinessAnalyticsScreen` | `src/modules/business/screens/BusinessAnalyticsScreen.tsx` | `BusinessAnalytics` | Business | Revenue by client, project delivery velocity | View venture charts, Review deliverables | COMPLETE |
| 86 | `EntertainmentDashboardScreen`| `src/modules/entertainment/screens/EntertainmentDashboardScreen.tsx`| `EntertainmentDashboard`| Entertainment | Movies, TV shows, books, podcasts tracker | Add media, Open watchlist, View stats | COMPLETE |
| 87 | `MediaLibraryScreen` | `src/modules/entertainment/screens/MediaLibraryScreen.tsx` | `MediaLibrary` | Entertainment | Catalogued media collection with status filters | Filter by medium (Book, Movie, TV), Rate | COMPLETE |
| 88 | `MediaDetailsScreen` | `src/modules/entertainment/screens/MediaDetailsScreen.tsx` | `MediaDetails` | Entertainment | Title summary, rating, review notes, progress | Update progress, Edit review, Toggle favorite | COMPLETE |
| 89 | `MediaFormScreen` | `src/modules/entertainment/screens/MediaFormScreen.tsx` | `AddEditMedia` | Entertainment | Media entry & rating review editor | Enter title, author/director, score, Save | COMPLETE |
| 90 | `EntertainmentFavoritesScreen`| `src/modules/entertainment/screens/EntertainmentFavoritesScreen.tsx`| `Favorites` | Entertainment | All-time favorite books, films, and albums | Filter favorites, Open media detail | COMPLETE |
| 91 | `ContinueWatchingScreen` | `src/modules/entertainment/screens/ContinueWatchingScreen.tsx` | `ContinueWatching` | Entertainment | In-progress media queue (Watching, Reading) | Update episode/page count, Mark completed | COMPLETE |
| 92 | `EntertainmentStatisticsScreen`| `src/modules/entertainment/screens/EntertainmentStatisticsScreen.tsx`| `Statistics` | Entertainment | Annual books read, hours watched, top genres | View reading goals, Genre breakdown | COMPLETE |
| 93 | `FoodDashboardScreen` | `src/modules/food/screens/FoodDashboardScreen.tsx` | `FoodDashboard` | Food | Recipes, restaurant visits, dining wishlist | Log meal, Add recipe, Open favorites | COMPLETE |
| 94 | `FoodLibraryScreen` | `src/modules/food/screens/FoodLibraryScreen.tsx` | `FoodLibrary` | Food | Recipe book & culinary dish collection | Filter by cuisine/dietary, Open recipe | COMPLETE |
| 95 | `FoodDetailsScreen` | `src/modules/food/screens/FoodDetailsScreen.tsx` | `FoodDetails` | Food | Recipe ingredients, cooking instructions, macros | Scale portions, Edit recipe, Add review | COMPLETE |
| 96 | `FoodFormScreen` | `src/modules/food/screens/FoodFormScreen.tsx` | `AddEditFood` | Food | Recipe creator & ingredient nutrition form | Add ingredients, write steps, Save | COMPLETE |
| 97 | `ExperienceDetailsScreen` | `src/modules/food/screens/ExperienceDetailsScreen.tsx` | `ExperienceDetails` | Food | Restaurant dining experience log & ratings | Rate food/ambiance, View receipt/photos | COMPLETE |
| 98 | `ExperienceFormScreen` | `src/modules/food/screens/ExperienceFormScreen.tsx` | `AddEditExperience` | Food | Restaurant visit review & dish recommendation form | Input restaurant, dish ordered, bill, Save | COMPLETE |
| 99 | `WishlistScreen` | `src/modules/food/screens/WishlistScreen.tsx` | `Wishlist` | Food | Restaurants and recipes to try wishlist | Mark visited, Reorder wishlist | COMPLETE |
| 100| `FavoritesScreen` (Food) | `src/modules/food/screens/FavoritesScreen.tsx` | `Favorites` | Food | Top-rated restaurants and favorite home meals | Filter favorites, Quick reorder | COMPLETE |
| 101| `FoodStatisticsScreen` | `src/modules/food/screens/FoodStatisticsScreen.tsx` | `Statistics` | Food | Dining spend, home-cooked ratio, top cuisines | View dining metrics, Macro estimates | COMPLETE |
| 102| `SettingsScreen` | `src/modules/settings/screens/SettingsScreen.tsx` | `SettingsScreen` | Settings | Profile, preferences, active workspace, data backup | Toggle theme, Export data, Manage workspaces | COMPLETE |
| 103| `PersonalizationDashboardScreen`| `src/modules/personalization/screens/PersonalizationDashboardScreen.tsx`| `PersonalizationDashboard`| Personalization | Domain affinity weights, behavioral toggles | Adjust weights, Reset personalization | COMPLETE |
| 104| `WorkspaceCreateScreen` | `src/modules/workspaces/screens/WorkspaceCreateScreen.tsx` | `WorkspaceCreateScreen` | Workspace | Tenant workspace creation wizard | Enter name, select type (Personal/Work), Submit | COMPLETE |
| 105| `WorkspaceMembersScreen` | `src/modules/workspaces/screens/WorkspaceMembersScreen.tsx` | `WorkspaceMembersScreen` | Workspace | Workspace member list & role assignments | Invite member, Modify role, Remove access | COMPLETE |
| 106| `WorkspaceSettingsScreen` | `src/modules/workspaces/screens/WorkspaceSettingsScreen.tsx` | `WorkspaceSettingsScreen` | Workspace | Workspace name, icon, isolation preferences | Update workspace metadata, Delete workspace | COMPLETE |
| 107| `ConversationScreen` | `src/modules/assistant/screens/ConversationScreen.tsx` | `AssistantScreen` | AI Assistant | Chat interface with contextual LifeOS assistant | Ask question, Trigger quick action, View context | COMPLETE |
| 108| `NotificationCenterScreen`| `src/modules/notifications/screens/NotificationCenterScreen.tsx`| `NotificationCenter`| Notifications | Notification feed with 1-tap resolution actions | Mark read, Snooze, Clear all, Navigate entity | COMPLETE |
| 109| `SearchHomeScreen` | `src/modules/search/screens/SearchHomeScreen.tsx` | `GlobalSearchHome` | Search | Instant cross-domain search with chips & history | Enter query, Select domain filter, Open item | COMPLETE |
| 110| `SearchResultsScreen` | `src/modules/search/screens/SearchResultsScreen.tsx` | N/A (Standalone) | Search | Search result list with grouped domain buckets | Expand group, Preview result card | PARTIAL |
| 111| `SearchDiagnosticsScreen` | `src/modules/search/screens/SearchDiagnosticsScreen.tsx` | N/A (Admin/Dev) | Search | Search query latency, token parser inspection | Inspect query AST, Benchmark engine | COMPLETE |
| 112| `DeveloperSearchScreen` | `src/modules/search/screens/DeveloperSearchScreen.tsx` | N/A (Admin/Dev) | Search | Developer raw JSON search probe | Test query payloads, Validate raw schema | COMPLETE |
| 113| `ActivityFeedScreen` | `src/modules/activity/screens/ActivityFeedScreen.tsx` | N/A (Unrouted) | Activity | Chronological audit log of all system mutations | Filter by domain/action, View details | ORPHANED |
| 114| `RecentlyViewedScreen` | `src/modules/activity/screens/RecentlyViewedScreen.tsx` | N/A (Unrouted) | Recently Viewed | LRU history of recently inspected entities | Clear history, Navigate to entity | ORPHANED |
| 115| `FavoritesScreen` (Universal)| `src/modules/favorites/screens/FavoritesScreen.tsx` | N/A (Unrouted) | Favorites | Unified manager for all starred cross-domain items | Filter by entity type, Unfavorite item | ORPHANED |
| 116| `IntelligenceScreen` | `src/modules/intelligence/screens/IntelligenceScreen.tsx` | N/A (Unrouted) | Intelligence | Proactive daily plan, recommendations, insights | Accept suggestion, Dismiss recommendation | ORPHANED |
| 117| `SecurityDashboardScreen` | `src/modules/security/screens/SecurityDashboardScreen.tsx` | N/A (Unrouted) | Security | API keys, active sessions, security health score | Revoke session, Rotate API keys | ORPHANED |
| 118| `SyncScreens` (Bundle) | `src/modules/sync/screens/SyncScreens.tsx` | N/A (Unrouted) | Sync | SyncDashboard, Conflicts, Diagnostics, OfflineQueue | Force sync, Resolve conflict, Clear queue | ORPHANED |
| 119| `TimelineScreens` (Bundle) | `src/modules/timeline/screens/TimelineScreens.tsx` | N/A (Unrouted) | Timeline | TimelineHomeScreen, TimelineDetailsScreen | Browse timeline by date, View entity timeline | ORPHANED |
| 120| `WorkflowScreens` (Bundle) | `src/modules/workflows/screens/WorkflowScreens.tsx` | N/A (Unrouted) | Automation | WorkflowDashboard, WorkflowList, Builder | Toggle workflow, Run manual execution | ORPHANED |
| 121| `WorkflowExecutionDetailsScreen`| `src/modules/workflows/screens/WorkflowExecutionDetailsScreen.tsx`| N/A (Unrouted)| Automation | Execution run trace, step outputs, approval/retry | Approve step, Reject step, Retry failed run | ORPHANED |
| 122| `ExploreScreen` | `src/navigation/screens/ExploreScreen.tsx` | `ExploreScreen` | Explore | Legacy discovery and explore screen | Browse recommendations | ORPHANED |

---

## 5. Domain-by-Domain Frontend Map

| Domain | List Screen | Detail Screen | Create Form | Edit Form | Delete / Archive | Restore UI | Search / Filter | Quick Actions | Implementation Status |
|---|---|---|---|---|---|---|---|---|---|
| **Auth** | N/A | N/A | `LoginScreen` | N/A | N/A | N/A | N/A | Sign in | COMPLETE |
| **Onboarding** | N/A | N/A | `OnboardingScreen` | N/A | N/A | N/A | N/A | Setup archetype | COMPLETE |
| **Command Center**| `LifeOSCommandCenterScreen` | Embedded | Quick Add Sheet | Embedded | Via widget | Via widget | Global Search | Focus / Brief | COMPLETE |
| **Productivity** | `TaskListScreen`, `EventsScreen` | Modal / Tab | `ProductivityDashboardScreen` | Embedded | Yes (Swipe/Trash) | No | Priority / Date | New Task / Event | COMPLETE |
| **Finance** | `PaymentListScreen` | `PaymentListScreen` | `AddEditPaymentScreen` | `AddEditPaymentScreen`| Yes (Ledger item) | No | Category filter | Quick Expense | COMPLETE |
| **Personal** | `FamilyListScreen` | `PersonDetailsScreen` | `PersonFormScreen` | `PersonFormScreen` | Yes (`EntityHeader`) | No | Relationship filter | Add Contact | COMPLETE |
| **Health & Medical**| `MedicalDashboardScreen` | `MedicalRecordDetailsScreen` | `MedicalRecordFormScreen` | `MedicalRecordFormScreen` | Yes (`EntityHeader`) | No | Date / Doctor filter | Log Vitals | COMPLETE |
| **Memories** | `MemoryListScreen` | `MemoryDetailsScreen` | `MemoryFormScreen` | `MemoryFormScreen` | Yes (`EntityHeader`) | No | Mood / Tag chips | Quick Memory | COMPLETE |
| **Travel** | `TripListScreen` | `TripDetailsScreen` | `TripFormScreen` | `TripFormScreen` | Yes (`EntityHeader`) | No | Status / Location | Add Trip | COMPLETE |
| **Vehicle** | `VehicleListScreen` | `VehicleDetailsScreen` | `VehicleFormScreen` | `VehicleFormScreen` | Yes (`EntityHeader`) | No | Plate / Status | Log Refuel | COMPLETE |
| **Documents** | `DocumentLibraryScreen` | `DocumentDetailsScreen` | `DocumentFormScreen` | `DocumentFormScreen` | Yes (`EntityHeader`) | No | Folder / Tag search | Upload Doc | COMPLETE |
| **Business** | `CompanyListScreen`, `ProjectListScreen` | `CompanyDetailsScreen`, `ProjectDetailsScreen` | `CompanyFormScreen`, `ProjectFormScreen` | `CompanyFormScreen`, `ProjectFormScreen` | Yes (`EntityHeader`) | No | Status / Client | Add Project | COMPLETE |
| **Entertainment**| `MediaLibraryScreen` | `MediaDetailsScreen` | `MediaFormScreen` | `MediaFormScreen` | Yes (`EntityHeader`) | No | Media type filter | Log Watch/Read | COMPLETE |
| **Food & Dining**| `FoodLibraryScreen` | `FoodDetailsScreen` | `FoodFormScreen` | `FoodFormScreen` | Yes (`EntityHeader`) | No | Cuisine / Rating | Add Recipe | COMPLETE |
| **Workspaces** | `WorkspaceSettingsScreen` | `WorkspaceMembersScreen` | `WorkspaceCreateScreen` | `WorkspaceSettingsScreen` | Yes (Delete tenant) | No | Member search | Switch workspace | COMPLETE |
| **AI Assistant** | `ConversationScreen` | Message Trace | `ConversationScreen` | N/A | Clear Chat | No | Keyword search | Ask LifeOS | COMPLETE |
| **Notifications** | `NotificationCenterScreen` | Deep Link | Trigger Engine | N/A | Dismiss / Clear All| Snooze | Priority filter | 1-Tap Resolve | COMPLETE |
| **Search** | `SearchHomeScreen` | `PreviewBottomSheet` | N/A | N/A | Clear History | No | Multi-domain filter | Instant query | COMPLETE |
| **Automation** | `WorkflowScreens` | `WorkflowExecutionDetailsScreen` | Builder Modal | Builder Modal | Toggle / Disable | Retry | Status filter | Execute / Approve | PARTIAL (Unrouted Stack) |
| **Sync & Offline**| `SyncScreens` | `SyncStatusCard` | Mutation Queue | Replay Engine | Purge Queue | Force Sync | Error filter | Replay Mutations | PARTIAL (Unrouted Stack) |
| **Timeline** | `TimelineScreens` | `TimelineDetailsScreen` | Event Bus | N/A | N/A | N/A | Date filter | Add Event | PARTIAL (Unrouted Stack) |
| **Activity** | `ActivityFeedScreen` | Audit Card | Event Bus | N/A | N/A | N/A | Domain filter | Replay | PARTIAL (Unrouted Stack) |
| **Favorites** | `FavoritesScreen` | Embedded | `FavoriteButton` | N/A | Unstar | Star | Domain filter | Quick Access | PARTIAL (Unrouted Stack) |

---

## 6. Command Center Architecture

The Command Center is rendered by [`LifeOSCommandCenterScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/dashboard/screens/LifeOSCommandCenterScreen.tsx) and acts as the default home surface (`HomeStack -> HomeScreen`).

### Visual & Layout Hierarchy:
1. **Top System Layer**:
   - `OfflineBanner`: Renders at the top when network connectivity is lost.
   - `Header`: 
     - Left: Greeting title (`Command Center`), active date string.
     - Center/Left: `WorkspaceSwitcher` (Modal dropdown displaying current tenant name & type).
     - Right: Notification Bell icon with active unread badge count (`NotificationBadge`).
2. **Fixed High-Priority Surface**:
   - `AttentionCenterWidget`: Critical alerts, overdue tasks, pending workflow confirmations, expiring documents.
   - `SystemHealthWidget`: Operating system metrics, sync engine heartbeat, memory and latency status.
   - `DailyBriefWidget`: Proactive morning/evening summary, daily focus count, upcoming calendar items.
   - `ActivitySummaryWidget`: Recent activity sparklines across active domains.
   - `RecentlyViewedWidget`: Horizontal carousel of recently inspected cards.
   - `FavoritesWidget`: Starred shortcuts for instant one-tap access.
3. **Dynamic Personalized Surface (Ordered via Affinity Engine)**:
   - Driven by `getPersonalizedWidgetOrder(affinities)` in `DashboardPersonalizationOrder.ts`:
     - `NotificationWidget`
     - `SyncStatusCard`
     - `QuickActionsWidget` (1-tap captures)
     - `TimelineWidget` (Chronological day schedule)
     - `IntelligenceWidget` (Proactive suggestions, score-ranked recommendations)
     - `FinanceSummaryWidget` (Income, expenses, debt balances)
     - `AutomationWidget` (Active background automations, proposal approvals)
     - `TravelSummaryWidget` (Active trip countdown, itinerary status)
     - `VehicleAttentionWidget` (Service alerts, fuel status)
     - `PersonalHealthWidget` (Family check-ins, medication reminders)
4. **Floating Action Layer**:
   - Floating Action Button (`Ask LifeOS`) navigating directly to `ConversationScreen` (`AssistantScreen`).

### Command Center Widget Catalog:

| Widget | Component File | Primary Data Source | Available Actions | Navigation Target | Status |
|---|---|---|---|---|---|
| Attention Center | `AttentionCenterWidget.tsx` | `/notifications`, `/productivity/tasks` | Resolve alert, dismiss | Target entity deep-link | COMPLETE |
| System Health | `SystemHealthWidget.tsx` | `useSystemStatusStore` | Refresh status | `SyncScreens` | COMPLETE |
| Daily Brief | `DailyBriefWidget.tsx` | `usePersonalIntelligenceStore` | Start focus, review plan | `PlannerScreen` | COMPLETE |
| Activity Summary | `ActivitySummaryWidget.tsx` | `/activity/recent` | View all history | `ActivityFeedScreen` | COMPLETE |
| Recently Viewed | `RecentlyViewedWidget.tsx` | `useRecentlyViewedStore` | Select item, clear item | Target entity screen | COMPLETE |
| Favorites | `FavoritesWidget.tsx` | `useFavorites` | Open favorite, reorder | Target entity screen | COMPLETE |
| Quick Actions | `QuickActionsWidget.tsx` | Local Quick Actions | 1-tap Task, Expense, Memory | `QuickAddBottomSheet` | COMPLETE |
| Today's Timeline | `TimelineWidget.tsx` | `useTimeline` | View event, check off | `TimelineDetailsScreen` | COMPLETE |
| For You (Intel) | `IntelligenceWidget.tsx` | `usePersonalIntelligenceStore` | Accept recommendation, Dismiss | Target domain screen | COMPLETE |
| Finance Summary | `FinanceSummaryWidget.tsx` | `/finance/summary` | View ledger, add payment | `FinanceDashboard` | COMPLETE |
| Active Automations| `AutomationWidget.tsx` | `useWorkflows` | Approve, reject, pause | `WorkflowScreens` | COMPLETE |
| Travel Summary | `TravelSummaryWidget.tsx` | `useTravelSummary` | Open trip, view packing | `TripDetails` | COMPLETE |
| Vehicle Attention | `VehicleAttentionWidget.tsx` | `useVehicleAttention` | Schedule service, log fuel | `VehicleDetails` | COMPLETE |
| Personal Health | `PersonalHealthWidget.tsx` | `usePersonalHealth` | Log vitals, call contact | `MedicalDashboard` | COMPLETE |

---

## 7. Navigation Architecture

### Primary Navigation (Bottom Tab Bar — `MainTabs.tsx`):

| Tab Name | Tab Label | Icon | Route | Stack Navigator | Initial Screen |
|---|---|---|---|---|---|
| `HomeTab` | Home | `home` | `HomeScreen` | `HomeStack` | `LifeOSCommandCenterScreen` |
| `PlannerTab` | Planner | `calendar-today` | `PlannerScreen` | `ProductivityStack` | `ProductivityDashboardScreen` |
| `QuickAdd` | (FAB Button) | `add` (Center +) | Modal Trigger | Bottom Sheet | `QuickAddBottomSheet` |
| `PersonalTab` | Personal | `person` | `PersonalDashboard` | `PersonalStack` | `PersonalDashboardScreen` |
| `MemoriesTab` | Memories | `photo-album` | `MemoryDashboard` | `MemoriesStack` | `MemoryDashboardScreen` |
| `TravelTab` | Travel | `flight` | `TravelDashboard` | `TravelStack` | `TravelDashboardScreen` |
| `VehicleTab` | Vehicle | `directions-car` | `VehicleDashboard` | `VehicleStack` | `VehicleDashboardScreen` |
| `DocumentTab` | Docs | `folder` | `DocumentDashboard` | `DocumentStack` | `DocumentDashboardScreen` |
| `BusinessTab` | Business | `business-center` | `BusinessDashboard` | `BusinessStack` | `BusinessDashboardScreen` |
| `EntertainmentTab` | Media | `local-movies` | `EntertainmentDashboard` | `EntertainmentStack` | `EntertainmentDashboardScreen` |
| `FoodTab` | Food | `restaurant` | `FoodDashboard` | `FoodStack` | `FoodDashboardScreen` |
| `SettingsTab` | Settings | `settings` | `SettingsScreen` | `SettingsStack` | `SettingsScreen` |

---

## 8. Modals, Drawers & Overlays Inventory

| Name | File Path | Trigger Mechanism | Purpose | Actions | Status |
|---|---|---|---|---|---|
| `QuickAddBottomSheet` | `src/shared/components/QuickAddBottomSheet.tsx` | Center FAB tap in Bottom Tabs | 1-tap rapid creation sheet | Create Task, Note, Expense, Event, Memory | COMPLETE |
| `QuickCaptureModal` | `src/core/capture/QuickCaptureModal.tsx` | Quick action buttons | Keyboard-avoiding modal for 1-tap entry | Save Task, Save Expense, Save Reflection | COMPLETE |
| `WorkspaceSwitcher` | `src/shared/components/workspace/WorkspaceSwitcher.tsx` | Workspace badge in header | Switch active tenant isolation | Select workspace, Create new workspace | COMPLETE |
| `PreviewBottomSheet` | `src/shared/components/search/PreviewBottomSheet.tsx` | Tap search result card | Quick peek preview of entity details | Open full screen, Copy link, Close | COMPLETE |
| `FeedbackToast` | `src/shared/components/feedback/FeedbackToast.tsx` | Global `useToastStore` | Ephemeral success/error notification | Dismiss, Auto-hide (3000ms) | COMPLETE |
| `OfflineBanner` | `src/shared/components/sync/OfflineBanner.tsx` | Network disconnect event | Persistent visual warning of offline mode | Retry sync, View queued mutations | COMPLETE |
| `AppErrorBoundary` | `src/shared/components/AppErrorBoundary.tsx` | React runtime crash | Crash containment and recovery screen | Reload app, Reset cache, Copy error stack | COMPLETE |

---

## 9. Reusable Component Inventory

### 1. Universal Feedback & State:
- `StateView.tsx` (`src/shared/components/feedback/StateView.tsx`): 5-state UI renderer (`loading`, `success`, `empty`, `error`, `offline`).
- `FeedbackToast.tsx` (`src/shared/components/feedback/FeedbackToast.tsx`): Ephemeral alert toast.
- `AppErrorBoundary.tsx` (`src/shared/components/AppErrorBoundary.tsx`): Uncaught exception boundary.

### 2. Entity Management & CRUD Shells:
- `EntityHeader.tsx` (`src/shared/components/entity/EntityHeader.tsx`): Title, subtitle, Edit button, Delete button with confirmation.
- `EntityList.tsx` (`src/shared/components/entity/EntityList.tsx`): Generic virtualized FlatList with pull-to-refresh, search, and empty states.
- `EntityDetail.tsx` (`src/shared/components/entity/EntityDetail.tsx`): Loading/error wrapper for detail views.
- `EntityForm.tsx` (`src/shared/components/entity/EntityForm.tsx`): Form wrapper with submit button, validation error display.
- `EntityField.tsx` (`src/shared/components/entity/EntityField.tsx`): Standardized label, text input, error message.
- `EntityCard.tsx` (`src/shared/components/entity/EntityCard.tsx`): Standardized card with title, icon, right action element.

### 3. Search & Navigation:
- `SearchBar.tsx` (`src/shared/components/search/SearchBar.tsx`): Search input with debounce, clear icon, loading spinner.
- `SearchFilterChip.tsx` (`src/shared/components/search/SearchFilterChip.tsx`): Domain selector pill.
- `SearchResultCard.tsx` (`src/shared/components/search/SearchResultCard.tsx`): Card displaying entity type badge, matched text.
- `HighlightText.tsx` (`src/shared/components/search/HighlightText.tsx`): Substring regex highlighter for search tokens.
- `SearchGroup.tsx` (`src/shared/components/search/SearchGroup.tsx`): Collapsible accordion group for domain search results.

### 4. Intelligence, Graph & Relationships:
- `IntelligenceCard.tsx` (`src/shared/components/intelligence/IntelligenceCard.tsx`): Suggestion card with score badge and feedback buttons.
- `EntityInsightsSection.tsx` (`src/shared/components/intelligence/EntityInsightsSection.tsx`): Proactive insights attached to any entity.
- `TrendChart.tsx` (`src/shared/components/intelligence/TrendChart.tsx`): Directional metric sparkline.
- `GraphConnectionCard.tsx` (`src/shared/components/graph/GraphConnectionCard.tsx`): Connected cross-domain entity link.
- `EntityConnectionsSection.tsx` (`src/shared/components/graph/EntityConnectionsSection.tsx`): Cross-domain relationship graph section.
- `EntityTimelineSection.tsx` (`src/shared/components/timeline/EntityTimelineSection.tsx`): Chronological history of entity updates.

### 5. Personalization & Security:
- `AffinityBadge.tsx` (`src/shared/components/personalization/AffinityBadge.tsx`): Domain usage frequency indicator.
- `PersonalizationMetricsCard.tsx` (`src/shared/components/personalization/PersonalizationMetricsCard.tsx`): Weight distribution metrics.
- `SecurityHealthCard.tsx` (`src/shared/components/security/SecurityHealthCard.tsx`): Vulnerability and auth status.
- `SessionCard.tsx` (`src/shared/components/security/SessionCard.tsx`): Active device session with 1-tap revoke.
- `ApiKeyCard.tsx` (`src/shared/components/security/ApiKeyCard.tsx`): API key management card.

---

## 10. State Management Architecture

```
                                  ┌───────────────────────────┐
                                  │       AuthProvider        │ (Auth Context & Token)
                                  └─────────────┬─────────────┘
                                                │
                 ┌──────────────────────────────┼──────────────────────────────┐
                 │                              │                              │
  ┌──────────────▼─────────────┐ ┌──────────────▼─────────────┐ ┌──────────────▼─────────────┐
  │  ActiveWorkspaceStore      │ │  PersonalIntelligenceStore │ │     QuickCaptureStore       │
  │  (Workspace Switcher &     │ │  (Daily Plan, Proactive    │ │  (1-Tap Fast Capture &      │
  │   Reactive Invalidation)   │ │   Signals & Suggestions)   │ │   Validation Guard)         │
  └──────────────┬─────────────┘ └──────────────┬─────────────┘ └──────────────┬─────────────┘
                 │                              │                              │
                 └──────────────────────────────┼──────────────────────────────┘
                                                │
  ┌─────────────────────────────────────────────┴────────────────────────────────────────────┐
  │                                                                                          │
  ▼                                             ▼                                            ▼
┌────────────────────────────┐                ┌────────────────────────────┐               ┌────────────────────────────┐
│   RecentlyViewedStore      │                │       SyncStore            │               │      NotificationStore     │
│   (LRU Entity History)     │                │   (Offline Queue & Replay) │               │   (Unread Count & Alerts)  │
└────────────────────────────┘                └────────────────────────────┘               └────────────────────────────┘
```

### Store Matrix:

| Store / Context | File Path | Type | Responsibility | Persistence | Workspace Scoped |
|---|---|---|---|---|---|
| `AuthContext` | `src/core/auth/AuthProvider.tsx` | React Context | User session, JWT tokens, login/logout | `StorageAdapter` | No (User level) |
| `ThemeContext` | `src/theme/ThemeProvider.tsx` | React Context | Light / Dark theme palette, system sync | None (System) | No |
| `ActiveWorkspaceStore`| `src/core/workspace/ActiveWorkspaceStore.ts` | Zustand | Current tenant context, workspace switcher | `StorageAdapter` | No (Controls Scope)|
| `PersonalIntelligenceStore`| `src/core/intelligence/PersonalIntelligenceStore.ts`| Zustand | Daily plan, recommendation ranking, suggestions| `StorageAdapter` | Yes |
| `QuickCaptureStore` | `src/core/capture/QuickCaptureStore.ts` | Zustand | Fast task/expense capture form state | In-memory | Yes |
| `RecentlyViewedStore`| `src/core/history/RecentlyViewedStore.ts` | Zustand | LRU history of inspected entities | `StorageAdapter` | Yes |
| `FeedbackPreferenceStore`| `src/core/feedback/FeedbackPreferenceStore.ts` | Zustand | Dismissed recommendation penalties | `StorageAdapter` | Yes |
| `SystemStatusStore` | `src/core/system/SystemStatusStore.ts` | Zustand | Latency benchmarks, memory, throughput | In-memory | No |
| `NotificationStore` | `src/modules/notifications/state/NotificationStore.ts` | Zustand | Unread alerts, notification badge count | `StorageAdapter` | Yes |
| `SearchStore` | `src/modules/search/state/SearchStore.ts` | Zustand | Active search query, filter chips, results | In-memory | Yes |
| `SearchHistoryStore`| `src/modules/search/state/SearchHistoryStore.ts`| Zustand | Recent search query history | `StorageAdapter` | Yes |
| `AssistantStore` | `src/modules/assistant/state/AssistantStore.ts` | Zustand | Conversation message stream, follow-up chips| In-memory | Yes |
| `SyncStore` | `src/modules/sync/state/SyncStore.ts` | Zustand | Offline mutation queue, conflict logs | `StorageAdapter` | Yes |
| `WorkflowStore` | `src/modules/workflows/state/WorkflowStore.ts` | Zustand | Active automation execution states | In-memory | Yes |
| `TimelineStore` | `src/modules/timeline/state/TimelineStore.ts` | Zustand | Day schedule events, timeline cache | In-memory | Yes |
| `SecurityStore` | `src/modules/security/state/SecurityStore.ts` | Zustand | Active sessions, API tokens | In-memory | Yes |
| `ToastStore` | `src/shared/components/feedback/FeedbackToast.tsx` | Zustand | Ephemeral toast messages | In-memory | No |

---

## 11. Frontend API / Data Flow Architecture

```
User Action (Screen/Component)
  │
  ▼
Form / Action Validation (Zod & Local State)
  │
  ▼
TanStack Query Hook / Zustand Store Action
  │
  ▼
Domain API Endpoint Wrapper (`src/modules/*/api/*.ts`)
  │
  ▼
Core Axios HTTP Client (`src/core/api/client.ts`)
  ├── Injects Authorization Bearer Token
  ├── Injects `x-workspace-id` Tenant Header
  └── Catches Offline Network Errors -> Enqueues to `SyncStore`
  │
  ▼
Express Backend REST API (`/api/v1/...`)
```

### Major Domain Endpoint Mappings:
- **Authentication**: `LoginScreen` -> `useAuth()` -> `apiClient.post('/auth/login')`
- **Command Center**: `LifeOSCommandCenterScreen` -> `useDashboard()` -> `apiClient.get('/dashboard')`
- **Productivity**: `TaskListScreen` -> `productivityApi.getTasks()` -> `apiClient.get('/productivity/tasks')`
- **Finance**: `PaymentListScreen` -> `financeApi.getPayments()` -> `apiClient.get('/finance/payments')`
- **Personal**: `PersonDetailsScreen` -> `personalApi.getPerson(id)` -> `apiClient.get('/personal/persons/:id')`
- **Memories**: `MemoryListScreen` -> `memoriesApi.getMemories()` -> `apiClient.get('/memories')`
- **Travel**: `TripDetailsScreen` -> `travelApi.getTrip(id)` -> `apiClient.get('/travel/trips/:id')`
- **Vehicle**: `VehicleDetailsScreen` -> `vehicleApi.getVehicle(id)` -> `apiClient.get('/vehicle/vehicles/:id')`
- **Documents**: `DocumentLibraryScreen` -> `documentApi.getDocuments()` -> `apiClient.get('/documents')`
- **Business**: `ProjectDetailsScreen` -> `businessApi.getProject(id)` -> `apiClient.get('/business/projects/:id')`
- **Entertainment**: `MediaLibraryScreen` -> `entertainmentApi.getMedia()` -> `apiClient.get('/entertainment/media')`
- **Food**: `FoodLibraryScreen` -> `foodApi.getFood()` -> `apiClient.get('/food')`
- **Search**: `SearchHomeScreen` -> `searchApi.search(query)` -> `apiClient.get('/search?q=...')`
- **AI Assistant**: `ConversationScreen` -> `useAssistant()` -> `apiClient.post('/assistant/chat')`
- **Workspaces**: `WorkspaceSettingsScreen` -> `useWorkspace()` -> `apiClient.get('/workspaces/:id')`

---

## 12. Screen Relationship Graph

```mermaid
graph TD
    Root[RootNavigator] --> Auth[AuthStack]
    Root --> Onboarding[OnboardingScreen]
    Root --> MainTabs[MainTabs Navigator]

    Auth --> Login[LoginScreen]

    MainTabs --> HomeStack[HomeStack]
    MainTabs --> PlannerStack[ProductivityStack]
    MainTabs --> QuickAdd[QuickAddBottomSheet Modal]
    MainTabs --> PersonalStack[PersonalStack]
    MainTabs --> MemoriesStack[MemoriesStack]
    MainTabs --> TravelStack[TravelStack]
    MainTabs --> VehicleStack[VehicleStack]
    MainTabs --> DocStack[DocumentStack]
    MainTabs --> BusinessStack[BusinessStack]
    MainTabs --> MediaStack[EntertainmentStack]
    MainTabs --> FoodStack[FoodStack]
    MainTabs --> SettingsStack[SettingsStack]

    HomeStack --> CC[LifeOSCommandCenterScreen]
    CC --> AskAI[ConversationScreen]
    CC --> NotiCenter[NotificationCenterScreen]
    CC --> FinDash[FinanceDashboardScreen]
    FinDash --> PayList[PaymentListScreen]
    FinDash --> LentList[MoneyLentListScreen]
    FinDash --> BorrowList[MoneyBorrowedListScreen]
    FinDash --> AddPay[AddEditPaymentScreen]
    FinDash --> FinAnalytics[FinanceAnalyticsScreen]

    PlannerStack --> ProdDash[ProductivityDashboardScreen]
    ProdDash --> Tasks[TaskListScreen]
    ProdDash --> Calendar[CalendarScreen]
    ProdDash --> Events[EventsScreen]
    ProdDash --> Routines[RoutineScreen]
    ProdDash --> Birthdays[BirthdayListScreen]

    PersonalStack --> PersDash[PersonalDashboardScreen]
    PersDash --> Family[FamilyListScreen] --> PersonDetail[PersonDetailsScreen] --> EditPerson[PersonFormScreen]
    PersDash --> Medical[MedicalDashboardScreen] --> MedDetail[MedicalRecordDetailsScreen] --> EditMed[MedicalRecordFormScreen]
    PersDash --> RelDash[RelationshipDashboardScreen]
    PersDash --> Emergency[EmergencyContactsScreen]
    PersDash --> Insurance[InsuranceDashboardScreen]

    MemoriesStack --> MemDash[MemoryDashboardScreen]
    MemDash --> MemList[MemoryListScreen] --> MemDetail[MemoryDetailsScreen] --> EditMem[MemoryFormScreen]
    MemDash --> AlbumList[AlbumListScreen] --> AlbumDetail[AlbumDetailsScreen]
    MemDash --> AchList[AchievementListScreen] --> AchDetail[AchievementDetailsScreen]
    MemDash --> Quotes[QuotesLibraryScreen]
    MemDash --> Vault[PhotoVaultScreen]
    MemDash --> Journal[JournalDashboardScreen] --> JEditor[JournalEditorScreen]

    TravelStack --> TravDash[TravelDashboardScreen]
    TravDash --> TripList[TripListScreen] --> TripDetail[TripDetailsScreen] --> EditTrip[TripFormScreen]
    TripDetail --> Itinerary[ItineraryPlannerScreen]
    TravDash --> Bucket[TravelBucketListScreen]
    TravDash --> Visited[VisitedPlacesScreen] --> PlaceDetail[PlaceDetailsScreen]
    TravDash --> PlaceSearch[PlaceSearchScreen]
    TravDash --> TravStats[TravelStatisticsScreen]

    VehicleStack --> VehDash[VehicleDashboardScreen]
    VehDash --> VehList[VehicleListScreen] --> VehDetail[VehicleDetailsScreen] --> EditVeh[VehicleFormScreen]
    VehDetail --> Service[ServiceHistoryScreen]
    VehDetail --> Fuel[FuelHistoryScreen]
    VehDetail --> Repair[RepairHistoryScreen]
    VehDetail --> PUC[PollutionCertificatesScreen]
    VehDetail --> VehDocs[VehicleDocumentsScreen]
    VehDetail --> Challan[ChallansScreen]
    VehDash --> VehStats[VehicleAnalyticsScreen]

    DocStack --> DocDash[DocumentDashboardScreen]
    DocDash --> DocLib[DocumentLibraryScreen] --> DocDetail[DocumentDetailsScreen] --> EditDoc[DocumentFormScreen]
    DocDash --> DocCat[DocumentCategoriesScreen]
    DocDash --> DocTags[DocumentTagsScreen]
    DocDash --> Expiry[ExpiryCenterScreen]
    DocDash --> DocStats[DocumentAnalyticsScreen]

    BusinessStack --> BizDash[BusinessDashboardScreen]
    BizDash --> CoList[CompanyListScreen] --> CoDetail[CompanyDetailsScreen] --> EditCo[CompanyFormScreen]
    BizDash --> ProjList[ProjectListScreen] --> ProjDetail[ProjectDetailsScreen] --> EditProj[ProjectFormScreen]
    BizDash --> IdeaList[IdeaListScreen] --> IdeaDetail[IdeaDetailsScreen] --> EditIdea[IdeaFormScreen]
    BizDash --> ClientList[ClientListScreen] --> ClientDetail[ClientDetailsScreen] --> EditClient[ClientFormScreen]
    BizDash --> MeetList[MeetingCalendarScreen] --> MeetDetail[MeetingDetailsScreen] --> EditMeet[MeetingFormScreen]
    BizDash --> BizStats[BusinessAnalyticsScreen]

    MediaStack --> EntDash[EntertainmentDashboardScreen]
    EntDash --> MediaLib[MediaLibraryScreen] --> MediaDetail[MediaDetailsScreen] --> EditMedia[MediaFormScreen]
    EntDash --> ContWatch[ContinueWatchingScreen]
    EntDash --> EntFav[EntertainmentFavoritesScreen]
    EntDash --> EntStats[EntertainmentStatisticsScreen]

    FoodStack --> FoodDash[FoodDashboardScreen]
    FoodDash --> FoodLib[FoodLibraryScreen] --> FoodDetail[FoodDetailsScreen] --> EditFood[FoodFormScreen]
    FoodDash --> ExpDetail[ExperienceDetailsScreen] --> EditExp[ExperienceFormScreen]
    FoodDash --> FoodWish[WishlistScreen]
    FoodDash --> FoodFav[FavoritesScreen]
    FoodDash --> FoodStats[FoodStatisticsScreen]

    SettingsStack --> Settings[SettingsScreen]
    Settings --> Personalization[PersonalizationDashboardScreen]
    Settings --> WSCreate[WorkspaceCreateScreen]
    Settings --> WSMember[WorkspaceMembersScreen]
    Settings --> WSSettings[WorkspaceSettingsScreen]
```

---

## 13. Responsive & Mobile Architecture

1. **Touch Targets**:
   - Navigation icons, buttons, list row touchables, and modal close triggers are calibrated to $\ge 44 \times 44\text{ px}$ touch targets.
2. **Keyboard Handling**:
   - `KeyboardAvoidingView` with `behavior={Platform.OS === 'ios' ? 'padding' : undefined}` configured on all modal sheets (`QuickCaptureModal`, `QuickAddBottomSheet`) and form views (`PersonFormScreen`, `TripFormScreen`, `AddEditPaymentScreen`).
3. **Safe Area Insets**:
   - Handled via `react-native-safe-area-context` (`useSafeAreaInsets()`) across tab bars, headers, and floating action buttons.
4. **Platform Form Factors**:
   - Designed primarily for responsive single-screen mobile usage (iOS / Android) with horizontal scroll and responsive card wrappers for web.

---

## 14. Theme & Design System Inventory

Defined in [`src/theme/`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/theme/index.ts):

- **Palette**:
  - `primary`: `#0066CC` (Electric Indigo / Sapphire Blue)
  - `secondary`: `#6B7280` (Neutral Gray)
  - `success`: `#10B981` (Emerald Green)
  - `warning`: `#F59E0B` (Amber Orange)
  - `danger`: `#EF4444` (Rose Red)
  - `background (Light)`: `#F9FAFB`
  - `background (Dark)`: `#000000` / `#111827`
  - `card (Light)`: `#FFFFFF`
  - `card (Dark)`: `#1F2937`
- **Typography**: Inter / System Sans, hierarchy from `h1` ($28\text{px}$ bold) down to `caption` ($12\text{px}$).
- **Spacing Scale**: 4, 8, 12, 16, 24, 32, 48 px.
- **Border Radius Scale**: `sm` (4px), `md` (8px), `lg` (12px), `xl` (16px), `full` (9999px).

---

## 15. UI Status Audit Summary

| Status Category | Count | Description |
|---|---:|---|
| **COMPLETE** | **110** | Fully functional, styled, connected to API/stores, and reachable from navigation |
| **PARTIAL** | **2** | Exists with UI structure but lacks direct routing links or secondary tab integration (`SearchResultsScreen`, `WorkflowBuilder`) |
| **PLACEHOLDER** | **3** | Shell screen rendering "Coming Soon" or empty frame (`FoodMap`, `SearchFilters`, `SearchResults` in SearchStack) |
| **ORPHANED** | **9** | Functional screens implemented in codebase but not registered in active navigation stacks (`ActivityFeedScreen`, `RecentlyViewedScreen`, `FavoritesScreen`, `IntelligenceScreen`, `SecurityDashboardScreen`, `SyncScreens`, `TimelineScreens`, `WorkflowScreens`, `ExploreScreen`) |
| **DUPLICATED** | **2** | `HomeScreen.tsx` (superseded by `LifeOSCommandCenterScreen.tsx`), `ContinueWatchingScreen.tsx` (reused across 3 route names) |
| **TOTAL SCREENS** | **126** | Total standalone UI screen components in `frontend/src/` |

---

## 16. Missing UI Surfaces & Gaps

| Capability | Backend Exists | Frontend Exists | Missing UI Surface | Priority | Evidence |
|---|---|---|---|---|---|
| **Dedicated Search View** | Yes (`/search`) | Partial (`SearchHomeScreen`) | Dedicated Search tab or header icon linking directly to full search stack | P1 | `SearchStack.tsx` is unmounted in `MainTabs` |
| **Timeline Feed Screen** | Yes (`/timeline`) | Yes (`TimelineScreens.tsx`)| Active navigation route from Command Center to full Timeline Screen | P1 | Currently only embedded as widget |
| **Universal Favorites Screen**| Yes (`/favorites`)| Yes (`FavoritesScreen.tsx`)| Active navigation route to universal favorites manager | P2 | Reached only via home widget |
| **Workflow Engine UI** | Yes (`/workflows`)| Yes (`WorkflowScreens.tsx`)| Active navigation route to view and edit automation workflows | P1 | Workflow screens exist but lack stack registration |
| **Sync & Conflict UI** | Yes (`/sync`) | Yes (`SyncScreens.tsx`)| Visual Conflict Resolution sheet when offline mutations clash | P2 | `SyncScreens.tsx` exists in modules/sync/screens |
| **Security & Sessions UI** | Yes (`/security`)| Yes (`SecurityDashboardScreen`)| Security & active sessions screen inside Settings Stack | P2 | Exists in `modules/security/screens` |

---

## 17. Recommended UI Build & Redesign Order

1. **Global Design System & Tokens**:
   - Standardize NativeWind design tokens, typography, dark/light cards, and form input states.
2. **Core Navigation Shell**:
   - Modernize bottom navigation bar (`MainTabs.tsx`) with clear active states, unified headers, and top-bar search access.
3. **Command Center 4.0 Redesign**:
   - Elevate the daily operating layout with high-impact summary cards (Attention Center, Focus Now, Today Timeline, Daily Brief).
4. **Mount Orphaned Power Stacks**:
   - Wire up `SearchStack`, `WorkflowScreens`, `TimelineScreens`, `ActivityFeedScreen`, and `SecurityDashboardScreen` into Settings and Command Center deep links.
5. **Quick Capture & Modal Sheets**:
   - Refine `QuickAddBottomSheet` and `QuickCaptureModal` with gesture-dismissible sheets and haptic touch feedback.
6. **Domain CRUD & Detail Pages**:
   - Redesign standard list/detail/form layouts across Finance, Productivity, Personal, Memories, Travel, Vehicle, Documents, Business, Media, and Food.
7. **Proactive AI & Assistant**:
   - Polish `ConversationScreen` and floating assistant bubble with markdown rendering and interactive action cards.

---

## 18. LIFEOS FRONTEND MASTER SCREEN LIST

### Authentication
- `LoginScreen` — `Login` — `frontend/src/modules/auth/screens/LoginScreen.tsx`

### Onboarding
- `OnboardingScreen` — `Onboarding` — `frontend/src/modules/onboarding/screens/OnboardingScreen.tsx`

### Command Center
- `LifeOSCommandCenterScreen` — `HomeScreen` — `frontend/src/modules/dashboard/screens/LifeOSCommandCenterScreen.tsx`
- `HomeScreen` (Legacy) — N/A (Orphaned) — `frontend/src/modules/dashboard/screens/HomeScreen.tsx`

### Productivity
- `ProductivityDashboardScreen` — `PlannerScreen` — `frontend/src/modules/productivity/screens/ProductivityDashboardScreen.tsx`
- `TaskListScreen` — N/A (Embedded Subview) — `frontend/src/modules/productivity/screens/TaskListScreen.tsx`
- `CalendarScreen` — N/A (Embedded Subview) — `frontend/src/modules/productivity/screens/CalendarScreen.tsx`
- `EventsScreen` — N/A (Embedded Subview) — `frontend/src/modules/productivity/screens/EventsScreen.tsx`
- `RoutineScreen` — N/A (Embedded Subview) — `frontend/src/modules/productivity/screens/RoutineScreen.tsx`
- `BirthdayListScreen` — N/A (Embedded Subview) — `frontend/src/modules/productivity/screens/BirthdayListScreen.tsx`

### Finance
- `FinanceDashboardScreen` — `FinanceDashboard` — `frontend/src/modules/finance/screens/FinanceDashboardScreen.tsx`
- `PaymentListScreen` — `PaymentList` — `frontend/src/modules/finance/screens/PaymentListScreen.tsx`
- `MoneyLentListScreen` — `MoneyLentList` — `frontend/src/modules/finance/screens/MoneyLentListScreen.tsx`
- `MoneyBorrowedListScreen` — `MoneyBorrowedList` — `frontend/src/modules/finance/screens/MoneyBorrowedListScreen.tsx`
- `AddEditPaymentScreen` — `AddEditPayment` — `frontend/src/modules/finance/screens/AddEditPaymentScreen.tsx`
- `FinanceAnalyticsScreen` — `FinanceAnalytics` — `frontend/src/modules/finance/screens/FinanceAnalyticsScreen.tsx`

### Personal
- `PersonalDashboardScreen` — `PersonalDashboard` — `frontend/src/modules/personal/screens/PersonalDashboardScreen.tsx`
- `FamilyListScreen` — `FamilyList` — `frontend/src/modules/personal/screens/FamilyListScreen.tsx`
- `PersonDetailsScreen` — `PersonDetails` — `frontend/src/modules/personal/screens/PersonDetailsScreen.tsx`
- `PersonFormScreen` — `AddEditPerson` — `frontend/src/modules/personal/screens/PersonFormScreen.tsx`
- `MedicalDashboardScreen` — `MedicalDashboard` — `frontend/src/modules/personal/screens/MedicalDashboardScreen.tsx`
- `MedicalRecordDetailsScreen` — `MedicalRecordDetails` — `frontend/src/modules/personal/screens/MedicalRecordDetailsScreen.tsx`
- `MedicalRecordFormScreen` — `AddEditMedical` — `frontend/src/modules/personal/screens/MedicalRecordFormScreen.tsx`
- `RelationshipDashboardScreen` — `RelationshipDashboard` — `frontend/src/modules/personal/screens/RelationshipDashboardScreen.tsx`
- `EmergencyContactsScreen` — `EmergencyContacts` — `frontend/src/modules/personal/screens/EmergencyContactsScreen.tsx`
- `InsuranceDashboardScreen` — `InsuranceDashboard` — `frontend/src/modules/personal/screens/InsuranceDashboardScreen.tsx`

### Memories
- `MemoryDashboardScreen` — `MemoryDashboard` — `frontend/src/modules/memories/screens/MemoryDashboardScreen.tsx`
- `MemoryListScreen` — `MemoryList` — `frontend/src/modules/memories/screens/MemoryListScreen.tsx`
- `AlbumListScreen` — `AlbumList` — `frontend/src/modules/memories/screens/AlbumListScreen.tsx`
- `AlbumDetailsScreen` — `AlbumDetails` — `frontend/src/modules/memories/screens/AlbumDetailsScreen.tsx`
- `AchievementListScreen` — `AchievementList` — `frontend/src/modules/memories/screens/AchievementListScreen.tsx`
- `AchievementDetailsScreen` — `AchievementDetails` — `frontend/src/modules/memories/screens/AchievementDetailsScreen.tsx`
- `QuotesLibraryScreen` — `QuotesLibrary` — `frontend/src/modules/memories/screens/QuotesLibraryScreen.tsx`
- `PhotoVaultScreen` — `PhotoVault` — `frontend/src/modules/memories/screens/PhotoVaultScreen.tsx`
- `MemoryDetailsScreen` — `MemoryDetails` — `frontend/src/modules/memories/screens/MemoryDetailsScreen.tsx`
- `MemoryFormScreen` — `AddEditMemory` — `frontend/src/modules/memories/screens/MemoryFormScreen.tsx`
- `JournalEditorScreen` — `JournalEditor` — `frontend/src/modules/memories/screens/JournalEditorScreen.tsx`
- `ReflectionDashboardScreen` — `ReflectionDashboard` — `frontend/src/modules/memories/screens/ReflectionDashboardScreen.tsx`
- `JournalDashboardScreen` — `JournalDashboard` — `frontend/src/modules/memories/screens/JournalDashboardScreen.tsx`

### Travel
- `TravelDashboardScreen` — `TravelDashboard` — `frontend/src/modules/travel/screens/TravelDashboardScreen.tsx`
- `TripListScreen` — `TripList` — `frontend/src/modules/travel/screens/TripListScreen.tsx`
- `TripDetailsScreen` — `TripDetails` — `frontend/src/modules/travel/screens/TripDetailsScreen.tsx`
- `TripFormScreen` — `AddEditTrip` — `frontend/src/modules/travel/screens/TripFormScreen.tsx`
- `TravelBucketListScreen` — `BucketList` — `frontend/src/modules/travel/screens/TravelBucketListScreen.tsx`
- `VisitedPlacesScreen` — `VisitedPlaces` — `frontend/src/modules/travel/screens/VisitedPlacesScreen.tsx`
- `PlaceDetailsScreen` — `PlaceDetails` — `frontend/src/modules/travel/screens/PlaceDetailsScreen.tsx`
- `PlaceSearchScreen` — `PlaceSearch` — `frontend/src/modules/travel/screens/PlaceSearchScreen.tsx`
- `ItineraryPlannerScreen` — `ItineraryPlanner` — `frontend/src/modules/travel/screens/ItineraryPlannerScreen.tsx`
- `TravelStatisticsScreen` — `TravelStatistics` — `frontend/src/modules/travel/screens/TravelStatisticsScreen.tsx`

### Vehicle
- `VehicleDashboardScreen` — `VehicleDashboard` — `frontend/src/modules/vehicle/screens/VehicleDashboardScreen.tsx`
- `VehicleListScreen` — `VehicleList` — `frontend/src/modules/vehicle/screens/VehicleListScreen.tsx`
- `VehicleDetailsScreen` — `VehicleDetails` — `frontend/src/modules/vehicle/screens/VehicleDetailsScreen.tsx`
- `VehicleFormScreen` — `AddEditVehicle` — `frontend/src/modules/vehicle/screens/VehicleFormScreen.tsx`
- `ServiceHistoryScreen` — `ServiceHistory` — `frontend/src/modules/vehicle/screens/ServiceHistoryScreen.tsx`
- `FuelHistoryScreen` — `FuelHistory` — `frontend/src/modules/vehicle/screens/FuelHistoryScreen.tsx`
- `RepairHistoryScreen` — `RepairHistory` — `frontend/src/modules/vehicle/screens/RepairHistoryScreen.tsx`
- `PollutionCertificatesScreen` — `PollutionCertificates` — `frontend/src/modules/vehicle/screens/PollutionCertificatesScreen.tsx`
- `VehicleDocumentsScreen` — `VehicleDocuments` — `frontend/src/modules/vehicle/screens/VehicleDocumentsScreen.tsx`
- `ChallansScreen` — `Challans` — `frontend/src/modules/vehicle/screens/ChallansScreen.tsx`
- `VehicleAnalyticsScreen` — `VehicleAnalytics` — `frontend/src/modules/vehicle/screens/VehicleAnalyticsScreen.tsx`

### Documents
- `DocumentDashboardScreen` — `DocumentDashboard` — `frontend/src/modules/documents/screens/DocumentDashboardScreen.tsx`
- `DocumentLibraryScreen` — `DocumentList` — `frontend/src/modules/documents/screens/DocumentLibraryScreen.tsx`
- `DocumentDetailsScreen` — `DocumentDetails` — `frontend/src/modules/documents/screens/DocumentDetailsScreen.tsx`
- `DocumentFormScreen` — `UploadDocument` — `frontend/src/modules/documents/screens/DocumentFormScreen.tsx`
- `DocumentCategoriesScreen` — `Categories` — `frontend/src/modules/documents/screens/DocumentCategoriesScreen.tsx`
- `DocumentTagsScreen` — `Tags` — `frontend/src/modules/documents/screens/DocumentTagsScreen.tsx`
- `DocumentAnalyticsScreen` — `DocumentAnalytics` — `frontend/src/modules/documents/screens/DocumentAnalyticsScreen.tsx`
- `ExpiryCenterScreen` — `ExpiryCenter` — `frontend/src/modules/documents/screens/ExpiryCenterScreen.tsx`

### Business
- `BusinessDashboardScreen` — `BusinessDashboard` — `frontend/src/modules/business/screens/BusinessDashboardScreen.tsx`
- `CompanyListScreen` — `CompanyList` — `frontend/src/modules/business/screens/CompanyListScreen.tsx`
- `CompanyDetailsScreen` — `CompanyDetails` — `frontend/src/modules/business/screens/CompanyDetailsScreen.tsx`
- `CompanyFormScreen` — `AddEditCompany` — `frontend/src/modules/business/screens/CompanyFormScreen.tsx`
- `ProjectListScreen` — `ProjectList` — `frontend/src/modules/business/screens/ProjectListScreen.tsx`
- `ProjectDetailsScreen` — `ProjectDetails` — `frontend/src/modules/business/screens/ProjectDetailsScreen.tsx`
- `ProjectFormScreen` — `AddEditProject` — `frontend/src/modules/business/screens/ProjectFormScreen.tsx`
- `IdeaListScreen` — `IdeaList` — `frontend/src/modules/business/screens/IdeaListScreen.tsx`
- `IdeaDetailsScreen` — `IdeaDetails` — `frontend/src/modules/business/screens/IdeaDetailsScreen.tsx`
- `IdeaFormScreen` — `AddEditIdea` — `frontend/src/modules/business/screens/IdeaFormScreen.tsx`
- `ClientListScreen` — `ClientList` — `frontend/src/modules/business/screens/ClientListScreen.tsx`
- `ClientDetailsScreen` — `ClientDetails` — `frontend/src/modules/business/screens/ClientDetailsScreen.tsx`
- `ClientFormScreen` — `AddEditClient` — `frontend/src/modules/business/screens/ClientFormScreen.tsx`
- `MeetingCalendarScreen` — `MeetingCalendar` — `frontend/src/modules/business/screens/MeetingCalendarScreen.tsx`
- `MeetingDetailsScreen` — `MeetingDetails` — `frontend/src/modules/business/screens/MeetingDetailsScreen.tsx`
- `MeetingFormScreen` — `AddEditMeeting` — `frontend/src/modules/business/screens/MeetingFormScreen.tsx`
- `BusinessAnalyticsScreen` — `BusinessAnalytics` — `frontend/src/modules/business/screens/BusinessAnalyticsScreen.tsx`

### Entertainment
- `EntertainmentDashboardScreen` — `EntertainmentDashboard` — `frontend/src/modules/entertainment/screens/EntertainmentDashboardScreen.tsx`
- `MediaLibraryScreen` — `MediaLibrary` — `frontend/src/modules/entertainment/screens/MediaLibraryScreen.tsx`
- `MediaDetailsScreen` — `MediaDetails` — `frontend/src/modules/entertainment/screens/MediaDetailsScreen.tsx`
- `MediaFormScreen` — `AddEditMedia` — `frontend/src/modules/entertainment/screens/MediaFormScreen.tsx`
- `EntertainmentFavoritesScreen` — `Favorites` — `frontend/src/modules/entertainment/screens/EntertainmentFavoritesScreen.tsx`
- `ContinueWatchingScreen` — `ContinueWatching` / `ContinueReading` / `ContinueListening` — `frontend/src/modules/entertainment/screens/ContinueWatchingScreen.tsx`
- `EntertainmentStatisticsScreen` — `Statistics` — `frontend/src/modules/entertainment/screens/EntertainmentStatisticsScreen.tsx`

### Food
- `FoodDashboardScreen` — `FoodDashboard` — `frontend/src/modules/food/screens/FoodDashboardScreen.tsx`
- `FoodLibraryScreen` — `FoodLibrary` — `frontend/src/modules/food/screens/FoodLibraryScreen.tsx`
- `FoodDetailsScreen` — `FoodDetails` — `frontend/src/modules/food/screens/FoodDetailsScreen.tsx`
- `FoodFormScreen` — `AddEditFood` — `frontend/src/modules/food/screens/FoodFormScreen.tsx`
- `ExperienceDetailsScreen` — `ExperienceDetails` — `frontend/src/modules/food/screens/ExperienceDetailsScreen.tsx`
- `ExperienceFormScreen` — `AddEditExperience` — `frontend/src/modules/food/screens/ExperienceFormScreen.tsx`
- `WishlistScreen` — `Wishlist` — `frontend/src/modules/food/screens/WishlistScreen.tsx`
- `FavoritesScreen` (Food) — `Favorites` — `frontend/src/modules/food/screens/FavoritesScreen.tsx`
- `FoodStatisticsScreen` — `Statistics` — `frontend/src/modules/food/screens/FoodStatisticsScreen.tsx`

### Settings & Workspaces
- `SettingsScreen` — `SettingsScreen` — `frontend/src/modules/settings/screens/SettingsScreen.tsx`
- `PersonalizationDashboardScreen` — `PersonalizationDashboard` — `frontend/src/modules/personalization/screens/PersonalizationDashboardScreen.tsx`
- `WorkspaceCreateScreen` — `WorkspaceCreateScreen` — `frontend/src/modules/workspaces/screens/WorkspaceCreateScreen.tsx`
- `WorkspaceMembersScreen` — `WorkspaceMembersScreen` — `frontend/src/modules/workspaces/screens/WorkspaceMembersScreen.tsx`
- `WorkspaceSettingsScreen` — `WorkspaceSettingsScreen` — `frontend/src/modules/workspaces/screens/WorkspaceSettingsScreen.tsx`

### Search
- `SearchHomeScreen` — `GlobalSearchHome` — `frontend/src/modules/search/screens/SearchHomeScreen.tsx`
- `SearchResultsScreen` — N/A (Standalone) — `frontend/src/modules/search/screens/SearchResultsScreen.tsx`
- `SearchDiagnosticsScreen` — N/A (Dev Tool) — `frontend/src/modules/search/screens/SearchDiagnosticsScreen.tsx`
- `DeveloperSearchScreen` — N/A (Dev Tool) — `frontend/src/modules/search/screens/DeveloperSearchScreen.tsx`

### AI Assistant & Notifications
- `ConversationScreen` — `AssistantScreen` — `frontend/src/modules/assistant/screens/ConversationScreen.tsx`
- `NotificationCenterScreen` — `NotificationCenter` — `frontend/src/modules/notifications/screens/NotificationCenterScreen.tsx`

### Activity, Favorites, Intelligence & Workflows (Orphaned / Unrouted)
- `ActivityFeedScreen` — N/A — `frontend/src/modules/activity/screens/ActivityFeedScreen.tsx`
- `RecentlyViewedScreen` — N/A — `frontend/src/modules/activity/screens/RecentlyViewedScreen.tsx`
- `FavoritesScreen` (Universal) — N/A — `frontend/src/modules/favorites/screens/FavoritesScreen.tsx`
- `IntelligenceScreen` — N/A — `frontend/src/modules/intelligence/screens/IntelligenceScreen.tsx`
- `SecurityDashboardScreen` — N/A — `frontend/src/modules/security/screens/SecurityDashboardScreen.tsx`
- `SyncScreens` (Bundle: SyncDashboard, Conflicts, Diagnostics, Queue) — N/A — `frontend/src/modules/sync/screens/SyncScreens.tsx`
- `TimelineScreens` (Bundle: TimelineHome, TimelineDetails) — N/A — `frontend/src/modules/timeline/screens/TimelineScreens.tsx`
- `WorkflowScreens` (Bundle: Dashboard, List, Builder) — N/A — `frontend/src/modules/workflows/screens/WorkflowScreens.tsx`
- `WorkflowExecutionDetailsScreen` — N/A — `frontend/src/modules/workflows/screens/WorkflowExecutionDetailsScreen.tsx`
- `ExploreScreen` — `ExploreScreen` — `frontend/src/navigation/screens/ExploreScreen.tsx`
