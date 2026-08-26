# 📱 LifeOS — Comprehensive UI Screen Architecture & Hierarchy

This document details the complete frontend screen structure, navigation architecture, nested stack relationships, and component hierarchies for UI generation and wireframing in **LifeOS**.

---

## 🏗️ 1. Root & High-Level Navigation Topology

LifeOS utilizes **React Navigation (Native Stack & Bottom Tabs)** with an auth-gate and persistent glassmorphic navigation bar.

```
RootNavigator
 ├── [Unauthenticated] ── AuthStack
 │    └── LoginScreen
 ├── [Onboarding State] ── OnboardingScreen
 └── [Authenticated] ── MainTabs (Glassmorphic Bottom Tab Bar)
      ├── 1. HomeTab ─────── HomeStack (Command Center & Embedded Domain Gateways)
      ├── 2. AITab ───────── AssistantStack (Conversational AI Copilot)
      ├── 3. AddTab ──────── QuickAddBottomSheet / QuickCaptureModal Trigger
      ├── 4. SearchTab ───── SearchStack (Global Universal Search & Filtering)
      └── 5. ProfileTab ──── SettingsStack (User Profile, Workspace & Security)
```

---

## 🧭 2. Bottom Navigation Tabs (`MainTabs`)

| Tab Identifier | Screen / Stack | Icon / Label | Key Capabilities & UX Function |
| :--- | :--- | :--- | :--- |
| **`HomeTab`** | `HomeStack` | **Home** | Executive Command Center, widget grid, live stats, notifications, and all sub-domain navigation. |
| **`AITab`** | `AssistantStack` | **LifeOS AI** | Multimodal conversational intelligence, task execution, tool-calling UI, contextual prompts. |
| **`AddTab`** | *Modal Action* | **+ (Quick Add)** | Center floating button opening `QuickAddBottomSheet` (Task, Expense, Trip, Doc, etc.) & `QuickCaptureModal`. |
| **`SearchTab`** | `SearchStack` | **Search** | Global indexed search across all entities (transactions, documents, trips, contacts, notes) with facet filters. |
| **`ProfileTab`** | `SettingsStack` | **Profile** | User profile, workspace switching, personalization studio, biometrics & security center. |

---

## 🗂️ 3. Detailed Screen Hierarchy by Domain

---

### 1. Authentication & Onboarding
* **Path:** `src/modules/auth`, `src/modules/onboarding`

```
Auth & Onboarding
 ├── LoginScreen (Email/Password, Biometric authentication, Session recovery)
 └── OnboardingScreen (Workspace setup, domain module activation, personal preferences)
```

---

### 2. Command Center & Core Hub (`HomeStack`)
* **Path:** `src/modules/dashboard`, `src/modules/activity`, `src/modules/notifications`, `src/modules/intelligence`, `src/modules/timeline`, `src/modules/sync`, `src/modules/workflows`

```
HomeStack
 ├── LifeOSCommandCenterScreen (Main Dashboard with customizable modular widgets)
 ├── NotificationCenterScreen (Inbox, alerts, and system notifications)
 ├── ExploreScreen (Discovery grid for all domain stacks & features)
 ├── IntelligenceScreen (AI insights, suggestions, life predictions)
 ├── TimelineHomeScreen (Unified chronographic event stream)
 ├── SyncDashboardScreen (Offline queue, conflict resolver, server sync status)
 ├── ActivityFeedScreen (Recent timeline of changes across modules)
 ├── RecentlyViewedScreen (History of opened items)
 ├── FavoritesScreen (Pinned records across all modules)
 └── WorkflowExecutionDetailsScreen (Background automation run states & logs)
```

---

### 3. Finance & Cash Flow Module
* **Path:** `src/modules/finance`

```
Finance Flow
 ├── FinanceDashboardScreen (Net worth, monthly burn rate, cash flow breakdown, financial health score)
 ├── PaymentListScreen (All income & expense transactions with search, date range, and category filters)
 ├── AddEditPaymentScreen (Transaction creation/editor form with category picker, receipt scanner & split tags)
 ├── MoneyLentListScreen (Receivables tracker: debtor details, due dates, settlement logs)
 ├── MoneyBorrowedListScreen (Liabilities tracker: lender details, interest, repayment milestones)
 └── FinanceAnalyticsScreen (Category spend charts, monthly trends, budget limits, forecasting)
```

---

### 4. Travel & Exploration (`TravelStack`)
* **Path:** `src/modules/travel`

```
TravelStack
 ├── TravelDashboardScreen (Active itineraries, upcoming trips, scratch map overview, travel countdown)
 ├── TripListScreen (All past, active & upcoming journeys)
 ├── TripDetailsScreen (Timeline, reservations, flight tickets, expense breakdown, packing list)
 ├── TripFormScreen (Add/edit trip metadata, dates, destinations, companion list)
 ├── TravelBucketListScreen (Dream destinations & prioritized wishlist)
 ├── VisitedPlacesScreen (Interactive visited countries/cities scratch map)
 ├── PlaceSearchScreen (Destination discovery, attractions, place search)
 ├── PlaceDetailsScreen (Points of interest, notes, geotags, photos)
 ├── ItineraryPlannerScreen (Day-by-day scheduler, maps integration, activity timeblocking)
 └── TravelStatisticsScreen (Miles traveled, countries visited, flight metrics, continent charts)
```

---

### 5. Vehicle & Fleet Management (`VehicleStack`)
* **Path:** `src/modules/vehicle`

```
VehicleStack
 ├── VehicleDashboardScreen (Active vehicles, odometer, fuel summary, upcoming service badges)
 ├── VehicleListScreen (Garage list: cars, bikes, scooters)
 ├── VehicleDetailsScreen (Specs, registration details, health status, quick action triggers)
 ├── VehicleFormScreen (Vehicle registration, VIN, make/model, purchase details editor)
 ├── ServiceHistoryScreen (Maintenance logs, parts replaced, workshop notes, cost history)
 ├── FuelHistoryScreen (Fuel logs, mileage calculator, fuel economy efficiency graph)
 ├── RepairHistoryScreen (Incidents, insurance claims, mechanical repair logs)
 ├── PollutionCertificatesScreen (PUC records, validity dates, renew reminder alert)
 ├── VehicleDocumentsScreen (RC, insurance policies, permits, driver license links)
 ├── VehicleInsuranceScreen (Insurance policy coverage, validity, and claims tracking)
 ├── VehicleExpensesScreen (Expense overview, period trend & donut breakdown, expense history, and upcoming costs)
 ├── ChallansScreen (Traffic violation fines, payment status, dispute tracker)
 └── VehicleAnalyticsScreen (Total cost of ownership, monthly upkeep, fuel efficiency trends)
```

---

### 6. Vault & Documents (`DocumentStack`)
* **Path:** `src/modules/documents`

```
DocumentStack
 ├── DocumentDashboardScreen (Storage usage, expiring docs, quick category pills)
 ├── DocumentLibraryScreen (All files with search, tag filter, and preview cards)
 ├── DocumentDetailsScreen (OCR text reader, download/share, versioning, metadata)
 ├── DocumentFormScreen (Upload modal with camera/scanner/file picker)
 ├── DocumentCategoriesScreen (Category taxonomy: Identity, Legal, Finance, Medical, Education)
 ├── DocumentTagsScreen (Custom multi-tag management)
 ├── ExpiryCenterScreen (Passports, IDs, visas, contracts nearing expiration)
 └── DocumentAnalyticsScreen (Storage breakdown, document volume trends, format distribution)
```

---

### 7. Business, Projects & CRM (`BusinessStack`)
* **Path:** `src/modules/business`

```
BusinessStack
 ├── BusinessDashboardScreen (Active companies, revenue, pipeline, pending tasks)
 ├── CompanyListScreen & CompanyDetailsScreen & CompanyFormScreen (Corporate entities & subsidiaries)
 ├── ProjectListScreen & ProjectDetailsScreen & ProjectFormScreen (Milestones, kanban task board)
 ├── ClientListScreen & ClientDetailsScreen & ClientFormScreen (CRM contacts, deal stages, contracts)
 ├── IdeaListScreen & IdeaDetailsScreen & IdeaFormScreen (Brainstorming canvas, market feasibility, notes)
 ├── MeetingCalendarScreen & MeetingDetailsScreen & MeetingFormScreen (Agendas, calendar sync, minutes)
 └── BusinessAnalyticsScreen (Revenue velocity, client billables, deliverables, project burn rate)
```

---

### 8. Entertainment & Media (`EntertainmentStack`)
* **Path:** `src/modules/entertainment`

```
EntertainmentStack
 ├── EntertainmentDashboardScreen (Watchlist, currently playing, reading goals, entertainment streak)
 ├── MediaLibraryScreen (Movies, TV series, books, podcasts, video games, anime)
 ├── MediaDetailsScreen (Ratings, synopsis, personal review, season progress bar)
 ├── MediaFormScreen (Add/edit media entry with poster metadata & status picker)
 ├── ContinueWatchingScreen (In-progress media tracker)
 ├── EntertainmentFavoritesScreen (Curated hall-of-fame picks)
 └── EntertainmentStatisticsScreen (Hours watched, books read, genre breakdown charts)
```

---

### 9. Food, Dining & Recipes (`FoodStack`)
* **Path:** `src/modules/food`

```
FoodStack
 ├── FoodDashboardScreen (Meal log, restaurant recommendations, recent eats, macro glance)
 ├── FoodLibraryScreen (Dish & recipe database, dietary flags, ratings, prep times)
 ├── FoodDetailsScreen (Dish photo, recipe ingredients, nutritional breakdown, flavor notes)
 ├── FoodFormScreen (Log custom meals or create recipes)
 ├── ExperienceDetailsScreen & ExperienceFormScreen (Fine dining reviews, ambience rating, bills)
 ├── WishlistScreen (Saved cafes and restaurants to visit)
 ├── FavoritesScreen (Go-to restaurants & comfort meals)
 └── FoodStatisticsScreen (Cuisine distribution, dining out vs home-cooked, spend trends)
```

---

### 10. Productivity, Planner & Routines (`ProductivityStack`)
* **Path:** `src/modules/productivity`

```
ProductivityStack
 ├── ProductivityDashboardScreen / PlannerScreen (Today's agenda, priority tasks, focus timer)
 ├── TaskListScreen (Tasks by priority, inbox, backlog, tags, completion rates)
 ├── RoutineScreen (Morning/evening routines, habit streaks, checklist completions)
 └── EventsScreen (Calendar view, scheduled commitments, timeblocking)
```

---

### 11. Memories, Journals & Reflections (`MemoriesStack`)
* **Path:** `src/modules/memories`

```
MemoriesStack
 ├── MemoryDashboardScreen (On This Day flashbacks, milestones, mood trend)
 ├── MemoryListScreen & MemoryDetailsScreen & MemoryFormScreen (Photo memories, tagged persons)
 ├── AlbumListScreen & AlbumDetailsScreen (Curated thematic photo collections)
 ├── JournalDashboardScreen & JournalEditorScreen (Rich text diary with sentiment analysis & prompt starters)
 ├── ReflectionDashboardScreen (Weekly/Monthly guided life self-reflection prompts)
 ├── AchievementListScreen & AchievementDetailsScreen (Life trophies, personal milestones)
 ├── QuotesLibraryScreen (Favorite quotes & wisdom clips)
 └── PhotoVaultScreen (Encrypted private photo vault)
```

---

### 12. Personal, Family & Health (`PersonalStack`)
* **Path:** `src/modules/personal`

```
PersonalStack
 ├── PersonalDashboardScreen (Family tree, health reminders, upcoming birthdays, relationship cues)
 ├── FamilyListScreen & PersonDetailsScreen & PersonFormScreen (Member profiles, relation links)
 ├── MedicalDashboardScreen (Prescriptions, allergy list, vitals history, vaccinations)
 ├── MedicalRecordDetailsScreen & MedicalRecordFormScreen (Lab reports, doctor visits, diagnostic tests)
 ├── InsuranceDashboardScreen (Health/life insurance policies, coverage limits, policy numbers)
 ├── RelationshipDashboardScreen (Anniversaries, check-in cadences, birthday alerts)
 └── EmergencyContactsScreen (SOS contacts, blood group, ICE info, critical allergies)
```

---

### 13. Profile, Settings, Workspaces & Security (`SettingsStack`)
* **Path:** `src/modules/settings`, `src/modules/personalization`, `src/modules/workspaces`, `src/modules/security`

```
SettingsStack (Profile Tab)
 ├── SettingsScreen ─────────────────── UI-05 / UI-06 (Profile Hub, Metrics & Settings Group)
 ├── AccountScreen ──────────────────── UI-07 (Account / Personal Information)
 ├── SecurityDashboardScreen ────────── UI-08 (Security, Biometrics, Shield Hero, Sessions)
 ├── PersonalizationDashboardScreen ─── UI-09 (Preferences, Theme, Sliders Hero, Notifications)
 ├── WorkspaceSettingsScreen ────────── UI-10 (Workspace Settings, 4-Col Metrics, Management)
 ├── WorkspaceMembersScreen ─────────── UI-11 (Workspace Members, Statistics, Pending Invites)
 └── WorkspaceCreateScreen ──────────── UI-12 (Create Workspace Wizard, Presets & Theme)
```

---

## 🎨 14. UI Reference Mapping Index (UI-01 through UI-30)

| Identifier | Screen Name | File Path | Route Key |
| :--- | :--- | :--- | :--- |
| **UI-01 / UI-02** | **Command Center Dashboard** | [`LifeOSCommandCenterScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/dashboard/screens/LifeOSCommandCenterScreen.tsx) | `HomeScreen` |
| **UI-03** | **Explore / Discovery Hub** | [`ExploreScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/navigation/screens/ExploreScreen.tsx) | `ExploreScreen` |
| **UI-04** | **Universal Global Search** | [`SearchHomeScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/search/screens/SearchHomeScreen.tsx) | `GlobalSearchHome` |
| **UI-05 / UI-06** | **Profile & Settings Overview** | [`SettingsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/settings/screens/SettingsScreen.tsx) | `SettingsScreen` |
| **UI-07** | **Account / Personal Info** | [`AccountScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/settings/screens/AccountScreen.tsx) | `AccountScreen` |
| **UI-08** | **Security Dashboard** | [`SecurityDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/security/screens/SecurityDashboardScreen.tsx) | `SecurityDashboardScreen` |
| **UI-09** | **Preferences / Personalization** | [`PersonalizationDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personalization/screens/PersonalizationDashboardScreen.tsx) | `PersonalizationDashboard` |
| **UI-10** | **Workspace Settings** | [`WorkspaceSettingsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/workspaces/screens/WorkspaceSettingsScreen.tsx) | `WorkspaceSettingsScreen` |
| **UI-11** | **Workspace Members** | [`WorkspaceMembersScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/workspaces/screens/WorkspaceMembersScreen.tsx) | `WorkspaceMembersScreen` |
| **UI-12** | **Create Workspace** | [`WorkspaceCreateScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/workspaces/screens/WorkspaceCreateScreen.tsx) | `WorkspaceCreateScreen` |
| **UI-13** | **Finance Dashboard** | [`FinanceDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/FinanceDashboardScreen.tsx) | `FinanceDashboard` |
| **UI-14** | **Finance Transactions / Payments** | [`PaymentListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/PaymentListScreen.tsx) | `PaymentList` |
| **UI-15** | **Add / Edit Transaction** | [`AddEditPaymentScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/AddEditPaymentScreen.tsx) | `AddEditPayment` |
| **UI-16** | **Money Lent List** | [`MoneyLentListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/MoneyLentListScreen.tsx) | `MoneyLentList` |
| **UI-17** | **Money Borrowed List** | [`MoneyBorrowedListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/MoneyBorrowedListScreen.tsx) | `MoneyBorrowedList` |
| **UI-18** | **Finance Analytics** | [`FinanceAnalyticsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/FinanceAnalyticsScreen.tsx) | `FinanceAnalytics` |
| **UI-19** | **Travel Dashboard** | [`TravelDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TravelDashboardScreen.tsx) | `TravelDashboard` |
| **UI-20** | **Trips / Trip List** | [`TripListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TripListScreen.tsx) | `TripList` |
| **UI-21** | **Trip Details** | [`TripDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TripDetailsScreen.tsx) | `TripDetails` |
| **UI-22** | **Trip Itinerary** | [`TripItineraryScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TripItineraryScreen.tsx) | `TripItinerary` |
| **UI-23** | **Places** | [`PlacesScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/PlacesScreen.tsx) | `Places` |
| **UI-24** | **Place Details** | [`PlaceDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/PlaceDetailsScreen.tsx) | `PlaceDetails` |
| **UI-25** | **Bucket List** | [`TravelBucketListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TravelBucketListScreen.tsx) | `BucketList` |
| **UI-26** | **Vehicle Dashboard** | [`VehicleDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleDashboardScreen.tsx) | `VehicleDashboard` |
| **UI-27** | **Vehicle Details** | [`VehicleDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleDetailsScreen.tsx) | `VehicleDetails` |
| **UI-28** | **Fuel History** | [`FuelHistoryScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/FuelHistoryScreen.tsx) | `FuelHistory` |
| **UI-29** | **Repair History** | [`RepairHistoryScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/RepairHistoryScreen.tsx) | `RepairHistory` |
| **UI-30** | **Vehicle List / Garage** | [`VehicleListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleListScreen.tsx) | `VehicleList` |
| **UI-31** | **Add / Edit Vehicle** | [`AddEditVehicleScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/AddEditVehicleScreen.tsx) | `AddEditVehicle` |
| **UI-32** | **Vehicle Documents** | [`VehicleDocumentsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleDocumentsScreen.tsx) | `VehicleDocuments` |
| **UI-33** | **Vehicle Service & Maintenance** | [`VehicleServiceMaintenanceScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleServiceMaintenanceScreen.tsx) | `VehicleServiceMaintenance` |
| **UI-34** | **Vehicle Insurance & Claims** | [`VehicleInsuranceScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleInsuranceScreen.tsx) | `VehicleInsurance` |

---

### 14. AI Assistant & Universal Search
* **Path:** `src/modules/assistant`, `src/modules/search`

```
AssistantStack
 └── ConversationScreen (Voice/text AI chat, context card renderers, dynamic tool calling UI)

SearchStack
 ├── SearchHomeScreen (Recent search history, trending suggestions, domain quick filter chips)
 ├── SearchResultsScreen (Categorized cross-domain results with quick preview cards)
 ├── SearchDiagnosticsScreen (Index health, vector search embedding synchronization)
 └── DeveloperSearchScreen (Raw search schema, inverted index debugger)
```

---

## 🪟 4. Global Overlays, Sheets & Modals

| Component | Invocations | Purpose |
| :--- | :--- | :--- |
| **`QuickAddBottomSheet`** | Bottom Tab `+` button press | Rapid single-tap entity creation (Task, Expense, Note, Trip, Document, Vehicle, Memory). |
| **`QuickCaptureModal`** | Gesture / Floating Shortcut / AI Prompt | Instant multimodal intake (Voice memo transcription, Camera OCR scanning, Quick note). |
| **`OnboardingScreen`** | First app launch / new account | Persona calibration, initial workspace configuration, module activation toggles. |

---

## 🎨 5. UI Design Tokens & Component System For Generation

When generating or styling screens across this hierarchy, adhere to the following design system tokens:

* **Theme:** Glassmorphic Dark Matrix
* **Palette:**
  * Background: `#0B0F19` (Deep Obsidian)
  * Surface Card: `#1E293B` (Glassmorphic Slate with border `rgba(255,255,255,0.08)`)
  * Primary Accent: `#38BDF8` (Cyan Neon)
  * Secondary Accent: `#818CF8` (Indigo Glow)
  * Success / Active: `#34D399` (Emerald Mint)
  * Danger / Alert: `#F87171` (Coral Red)
* **Standard Screen Pattern:**
  1. **Header Bar**: Domain Icon Badge + Screen Title + Action Buttons (Search / Filter / Add).
  2. **Top Metric / KPI Strip**: 2-4 highlight cards showing aggregate domain metrics.
  3. **Section Tabs / Segmented Control**: Fast switching between list, analytics, and detail sub-views.
  4. **Interactive Card List**: Visual item cards with status chips, dates, and swipe actions.
  5. **Persistent Bottom Glass Navigation**: Unobstructed floating bar across all stack levels.

---

## 🗺️ 15. Comprehensive Master Directory of All UI Screens (Code Paths & In-App Navigation)

This master directory documents **every screen across all LifeOS modules and stacks**, detailing both the **repository code paths** and the **exact in-app user navigation flow** to reach each screen.

---

### 1. Command Center, Hub & System Utilities (`HomeStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UI-01 / UI-02** | **Command Center Dashboard** | [`LifeOSCommandCenterScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/dashboard/screens/LifeOSCommandCenterScreen.tsx) | `HomeScreen`<br>`HomeStack` | **Bottom Tab 1 (Home)** $\rightarrow$ Main Executive Dashboard | `navigation.navigate('HomeTab', { screen: 'HomeScreen' })` |
| **UI-03** | **Explore / Discovery Hub** | [`ExploreScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/navigation/screens/ExploreScreen.tsx) | `ExploreScreen`<br>`HomeStack` | **Home Tab** $\rightarrow$ Tap **"Explore Modules"** / Discovery Grid in header | `navigation.navigate('ExploreScreen')` |
| **System** | **Notification Center** | [`NotificationCenterScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/notifications/screens/NotificationCenterScreen.tsx) | `NotificationCenter`<br>`HomeStack` | **Home Tab** $\rightarrow$ Tap **Bell Icon (Notifications)** in top-right header | `navigation.navigate('NotificationCenter')` |
| **System** | **Intelligence & AI Insights** | [`IntelligenceScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/intelligence/screens/IntelligenceScreen.tsx) | `IntelligenceScreen`<br>`HomeStack` | **Home Tab** $\rightarrow$ Tap **AI Insights Card** / Intelligence banner on dashboard | `navigation.navigate('IntelligenceScreen')` |
| **System** | **Timeline Stream** | [`TimelineScreens.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/timeline/screens/TimelineScreens.tsx) | `TimelineHomeScreen`<br>`HomeStack` | **Home Tab** $\rightarrow$ Tap **"Timeline"** widget or Explore $\rightarrow$ Timeline | `navigation.navigate('TimelineHomeScreen')` |
| **System** | **Sync & Conflict Resolver** | [`SyncScreens.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/sync/screens/SyncScreens.tsx) | `SyncDashboardScreen`<br>`HomeStack` | **Home Tab** $\rightarrow$ Tap **Sync Status Badge** in top-right status bar | `navigation.navigate('SyncDashboardScreen')` |
| **System** | **Activity Feed** | [`ActivityFeedScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/activity/screens/ActivityFeedScreen.tsx) | `ActivityFeedScreen`<br>`HomeStack` | **Home Tab** $\rightarrow$ Tap **"Recent Activity"** section header $\rightarrow$ View All | `navigation.navigate('ActivityFeedScreen')` |
| **System** | **Recently Viewed History** | [`RecentlyViewedScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/activity/screens/RecentlyViewedScreen.tsx) | `RecentlyViewedScreen`<br>`HomeStack` | **Home Tab** $\rightarrow$ Explore $\rightarrow$ Tap **"Recently Viewed"** history row | `navigation.navigate('RecentlyViewedScreen')` |
| **System** | **Favorites Hub** | [`FavoritesScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/favorites/screens/FavoritesScreen.tsx) | `FavoritesScreen`<br>`HomeStack` | **Home Tab** $\rightarrow$ Explore $\rightarrow$ Tap **"Pinned & Favorites"** quick pill | `navigation.navigate('FavoritesScreen')` |
| **System** | **Workflow Execution Logs** | [`WorkflowExecutionDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/workflows/screens/WorkflowExecutionDetailsScreen.tsx) | `WorkflowExecutionDetailsScreen`<br>`HomeStack` | **Home Tab** $\rightarrow$ Explore $\rightarrow$ Automation Workflows $\rightarrow$ Run Details | `navigation.navigate('WorkflowExecutionDetailsScreen', { id?: string })` |

---

### 2. Finance & Cash Flow (`src/modules/finance`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UI-13** | **Finance Dashboard** | [`FinanceDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/FinanceDashboardScreen.tsx) | `FinanceDashboard`<br>`HomeStack` | **Home Tab** $\rightarrow$ Tap **Finance Gateway Widget** or Explore $\rightarrow$ Finance | `navigation.navigate('FinanceDashboard')` |
| **UI-14** | **Payment / Transaction List** | [`PaymentListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/PaymentListScreen.tsx) | `PaymentList`<br>`HomeStack` | **Finance Dashboard** $\rightarrow$ Tap **"Recent Transactions"** header or **"View All"** | `navigation.navigate('PaymentList')` |
| **UI-15** | **Add / Edit Transaction** | [`AddEditPaymentScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/AddEditPaymentScreen.tsx) | `AddEditPayment`<br>`HomeStack` | **Finance Dashboard** $\rightarrow$ Tap **"+" Add Button** or Bottom **"+"** Quick Add | `navigation.navigate('AddEditPayment', { id?: string })` |
| **UI-16** | **Money Lent List (Receivables)** | [`MoneyLentListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/MoneyLentListScreen.tsx) | `MoneyLentList`<br>`HomeStack` | **Finance Dashboard** $\rightarrow$ Tap **"Money Lent / Receivables"** summary card | `navigation.navigate('MoneyLentList')` |
| **UI-17** | **Money Borrowed List (Liabilities)**| [`MoneyBorrowedListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/MoneyBorrowedListScreen.tsx) | `MoneyBorrowedList`<br>`HomeStack` | **Finance Dashboard** $\rightarrow$ Tap **"Money Borrowed / Payables"** summary card | `navigation.navigate('MoneyBorrowedList')` |
| **UI-18** | **Finance Analytics** | [`FinanceAnalyticsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/finance/screens/FinanceAnalyticsScreen.tsx) | `FinanceAnalytics`<br>`HomeStack` | **Finance Dashboard** $\rightarrow$ Tap **"Spending Analytics"** / Cash Flow breakdown | `navigation.navigate('FinanceAnalytics')` |

---

### 3. Travel & Exploration (`TravelStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UI-19** | **Travel Dashboard** | [`TravelDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TravelDashboardScreen.tsx) | `TravelDashboard`<br>`TravelStack` / `HomeStack` | **Home Tab** $\rightarrow$ Tap **Travel Module Widget** or Explore $\rightarrow$ Travel | `navigation.navigate('TravelStack', { screen: 'TravelDashboard' })` |
| **UI-20** | **Trips / Trip List** | [`TripListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TripListScreen.tsx) | `TripList`<br>`TravelStack` | **Travel Dashboard** $\rightarrow$ Tap **"My Trips"** / **"View All Trips"** | `navigation.navigate('TripList')` |
| **UI-21** | **Trip Details** | [`TripDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TripDetailsScreen.tsx) | `TripDetails`<br>`TravelStack` | **Travel Dashboard** / **Trip List** $\rightarrow$ Tap active trip card (*Tokyo Explorer*) | `navigation.navigate('TripDetails', { id: string })` |
| **Form** | **Add / Edit Trip** | [`TripFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TripFormScreen.tsx) | `AddEditTrip`<br>`TravelStack` | **Travel Dashboard** $\rightarrow$ Tap **"+" Add Trip** button | `navigation.navigate('AddEditTrip', { id?: string })` |
| **UI-22** | **Trip Itinerary** | [`TripItineraryScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TripItineraryScreen.tsx) | `TripItinerary`<br>`TravelStack` | **Trip Details** $\rightarrow$ Tap **"Itinerary / Day Planner"** tab or card | `navigation.navigate('TripItinerary', { tripId: string })` |
| **UI-23** | **Places Hub** | [`PlacesScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/PlacesScreen.tsx) | `Places`<br>`TravelStack` | **Travel Dashboard** $\rightarrow$ Tap **"Places & Attractions"** quick action card | `navigation.navigate('Places')` |
| **UI-24** | **Place Details** | [`PlaceDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/PlaceDetailsScreen.tsx) | `PlaceDetails`<br>`TravelStack` | **Places Hub** / **Search** $\rightarrow$ Tap on any attraction / point of interest | `navigation.navigate('PlaceDetails', { id: string })` |
| **Search** | **Place Search** | [`PlaceSearchScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/PlaceSearchScreen.tsx) | `PlaceSearch`<br>`TravelStack` | **Places Hub** $\rightarrow$ Tap search input or attraction discovery field | `navigation.navigate('PlaceSearch')` |
| **UI-25** | **Travel Bucket List** | [`TravelBucketListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TravelBucketListScreen.tsx) | `BucketList`<br>`TravelStack` | **Travel Dashboard** $\rightarrow$ Tap **"Bucket List"** card / quick action | `navigation.navigate('BucketList')` |
| **Map** | **Visited Places Map** | [`VisitedPlacesScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/VisitedPlacesScreen.tsx) | `VisitedPlaces`<br>`TravelStack` | **Travel Dashboard** $\rightarrow$ Tap **"Visited Scratch Map"** interactive hero | `navigation.navigate('VisitedPlaces')` |
| **Planner** | **Itinerary Planner** | [`ItineraryPlannerScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/ItineraryPlannerScreen.tsx) | `ItineraryPlanner`<br>`TravelStack` | **Trip Details** $\rightarrow$ Tap **"Plan Schedule"** or Day scheduler | `navigation.navigate('ItineraryPlanner', { tripId: string })` |
| **Analytics**| **Travel Statistics** | [`TravelStatisticsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/travel/screens/TravelStatisticsScreen.tsx) | `TravelStatistics`<br>`TravelStack` | **Travel Dashboard** $\rightarrow$ Tap **"Travel Stats"** / Miles Flown card | `navigation.navigate('TravelStatistics')` |

---

### 4. Vehicle & Fleet Management (`VehicleStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UI-26** | **Vehicle Dashboard** | [`VehicleDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleDashboardScreen.tsx) | `VehicleDashboard`<br>`VehicleStack` / `HomeStack` | **Home Tab** $\rightarrow$ Tap **Vehicle Widget** / Attention Card or Explore $\rightarrow$ Vehicle | `navigation.navigate('VehicleStack', { screen: 'VehicleDashboard' })` |
| **UI-30** | **Vehicle List / Garage** | [`VehicleListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleListScreen.tsx) | `VehicleList`<br>`VehicleStack` / `HomeStack` | **Vehicle Dashboard** $\rightarrow$ Tap **"My Garage"** / **"View All Vehicles"** | `navigation.navigate('VehicleList')` |
| **UI-27** | **Vehicle Details** | [`VehicleDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleDetailsScreen.tsx) | `VehicleDetails`<br>`VehicleStack` | **Vehicle Dashboard** / **Garage** $\rightarrow$ Tap **Toyota Camry** hero card | `navigation.navigate('VehicleDetails', { id: 'veh_camry' })` |
| **UI-31** | **Add / Edit Vehicle** | [`AddEditVehicleScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/AddEditVehicleScreen.tsx) | `AddEditVehicle`<br>`VehicleStack` / `HomeStack` | **Vehicle Dashboard** / **Garage** $\rightarrow$ Tap **"+ Add Vehicle"** or Edit icon | `navigation.navigate('AddEditVehicle', { id?: string })` |
| **UI-33** | **Vehicle Service & Maintenance** | [`VehicleServiceMaintenanceScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleServiceMaintenanceScreen.tsx) | `VehicleServiceMaintenance` / `ServiceHistory`<br>`VehicleStack` / `HomeStack` | **Vehicle Details** / **Garage** $\rightarrow$ Tap **"Service Logs"** / Maintenance history | `navigation.navigate('VehicleServiceMaintenance')` |
| **UI-28** | **Fuel History** | [`FuelHistoryScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/FuelHistoryScreen.tsx) | `FuelHistory`<br>`VehicleStack` / `HomeStack` | **Vehicle Dashboard** / **Details** / **Garage** $\rightarrow$ Tap **"Fuel Log"** | `navigation.navigate('FuelHistory', { vehicleId?: 'veh_camry' })` |
| **UI-29** | **Repair History** | [`RepairHistoryScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/RepairHistoryScreen.tsx) | `RepairHistory`<br>`VehicleStack` / `HomeStack` | **Vehicle Dashboard** / **Details** / **Garage** $\rightarrow$ Tap **"Service / Repair History"** | `navigation.navigate('RepairHistory', { vehicleId?: 'veh_camry' })` |
| **Docs** | **Pollution Certificates** | [`PollutionCertificatesScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/PollutionCertificatesScreen.tsx) | `PollutionCertificates`<br>`VehicleStack` | **Vehicle Details** $\rightarrow$ Tap **"Pollution Certificate / PUC"** row | `navigation.navigate('PollutionCertificates')` |
| **UI-32** | **Vehicle Documents** | [`VehicleDocumentsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleDocumentsScreen.tsx) | `VehicleDocuments`<br>`VehicleStack` | **Vehicle Details** / **Garage** $\rightarrow$ Tap **"Documents"** quick action | `navigation.navigate('VehicleDocuments')` |
| **UI-34** | **Vehicle Insurance & Claims** | [`VehicleInsuranceScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleInsuranceScreen.tsx) | `VehicleInsurance`<br>`VehicleStack` / `HomeStack` | **Vehicle Documents** $\rightarrow$ Tap Insurance row / Context actions | `navigation.navigate('VehicleInsurance', { vehicleId?: 'veh_camry' })` |
| **UI-35** | **Vehicle Expenses & Costs** | [`VehicleExpensesScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleExpensesScreen.tsx) | `VehicleExpenses`<br>`VehicleStack` / `HomeStack` | **Vehicle Dashboard** / **Details** $\rightarrow$ Tap **"Vehicle Expenses"** / Cost Hero | `navigation.navigate('VehicleExpenses', { vehicleId?: 'veh_camry' })` |
| **Challan** | **Challans & Traffic Fines** | [`ChallansScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/ChallansScreen.tsx) | `Challans`<br>`VehicleStack` | **Vehicle Dashboard** $\rightarrow$ Tap **"Challans & Violations"** banner | `navigation.navigate('Challans')` |
| **Analytics**| **Vehicle Analytics** | [`VehicleAnalyticsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/vehicle/screens/VehicleAnalyticsScreen.tsx) | `VehicleAnalytics`<br>`VehicleStack` | **Vehicle Dashboard** $\rightarrow$ Tap **"Cost of Ownership"** / Analytics card | `navigation.navigate('VehicleAnalytics')` |

---

### 5. Vault & Documents (`DocumentStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Domain Hub** | **Document Dashboard** | [`DocumentDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/documents/screens/DocumentDashboardScreen.tsx) | `DocumentDashboard`<br>`DocumentStack` / `HomeStack` | **Home Tab** $\rightarrow$ Explore $\rightarrow$ Tap **Documents & Vault** | `navigation.navigate('DocumentStack', { screen: 'DocumentDashboard' })` |
| **Library** | **Document Library** | [`DocumentLibraryScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/documents/screens/DocumentLibraryScreen.tsx) | `DocumentList`<br>`DocumentStack` | **Document Dashboard** $\rightarrow$ Tap **"All Documents"** / **"View Library"** | `navigation.navigate('DocumentList')` |
| **Details** | **Document Details** | [`DocumentDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/documents/screens/DocumentDetailsScreen.tsx) | `DocumentDetails`<br>`DocumentStack` | **Document Library** $\rightarrow$ Tap on any document file card | `navigation.navigate('DocumentDetails', { id: string })` |
| **Upload** | **Upload Document / Scan** | [`DocumentFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/documents/screens/DocumentFormScreen.tsx) | `UploadDocument`<br>`DocumentStack` | **Document Dashboard** $\rightarrow$ Tap **"+" Upload Document** or Scan Camera | `navigation.navigate('UploadDocument', { id?: string })` |
| **Taxonomy** | **Document Categories** | [`DocumentCategoriesScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/documents/screens/DocumentCategoriesScreen.tsx) | `Categories`<br>`DocumentStack` | **Document Dashboard** $\rightarrow$ Tap **"Categories"** taxonomy pill | `navigation.navigate('Categories')` |
| **Taxonomy** | **Document Tags** | [`DocumentTagsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/documents/screens/DocumentTagsScreen.tsx) | `Tags`<br>`DocumentStack` | **Document Dashboard** $\rightarrow$ Tap **"Tags & Labels"** manager | `navigation.navigate('Tags')` |
| **Alerts** | **Expiry Center** | [`ExpiryCenterScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/documents/screens/ExpiryCenterScreen.tsx) | `ExpiryCenter`<br>`DocumentStack` | **Document Dashboard** $\rightarrow$ Tap **"Expiring Soon"** alert badge | `navigation.navigate('ExpiryCenter')` |
| **Analytics**| **Document Storage Analytics** | [`DocumentAnalyticsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/documents/screens/DocumentAnalyticsScreen.tsx) | `DocumentAnalytics`<br>`DocumentStack` | **Document Dashboard** $\rightarrow$ Tap **"Storage Usage Breakdown"** card | `navigation.navigate('DocumentAnalytics')` |

---

### 6. Business, Projects & CRM (`BusinessStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Domain Hub** | **Business Dashboard** | [`BusinessDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/BusinessDashboardScreen.tsx) | `BusinessDashboard`<br>`BusinessStack` / `HomeStack` | **Home Tab** $\rightarrow$ Explore $\rightarrow$ Tap **Business & CRM** | `navigation.navigate('BusinessStack', { screen: 'BusinessDashboard' })` |
| **Company** | **Company List & Details** | [`CompanyListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/CompanyListScreen.tsx), [`CompanyDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/CompanyDetailsScreen.tsx) | `CompanyList`, `CompanyDetails`<br>`BusinessStack` | **Business Dashboard** $\rightarrow$ Tap **"Companies"** / Venture card | `navigation.navigate('CompanyList')` |
| **Company** | **Add / Edit Company** | [`CompanyFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/CompanyFormScreen.tsx) | `AddEditCompany`<br>`BusinessStack` | **Company List** $\rightarrow$ Tap **"+" Add Company** | `navigation.navigate('AddEditCompany', { id?: string })` |
| **Projects** | **Project List & Details** | [`ProjectListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/ProjectListScreen.tsx), [`ProjectDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/ProjectDetailsScreen.tsx) | `ProjectList`, `ProjectDetails`<br>`BusinessStack` | **Business Dashboard** $\rightarrow$ Tap **"Active Projects"** / Kanban board | `navigation.navigate('ProjectList')` |
| **Projects** | **Add / Edit Project** | [`ProjectFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/ProjectFormScreen.tsx) | `AddEditProject`<br>`BusinessStack` | **Project List** $\rightarrow$ Tap **"+" Add Project** | `navigation.navigate('AddEditProject', { id?: string })` |
| **Ideas** | **Idea Canvas & Details** | [`IdeaListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/IdeaListScreen.tsx), [`IdeaDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/IdeaDetailsScreen.tsx) | `IdeaList`, `IdeaDetails`<br>`BusinessStack` | **Business Dashboard** $\rightarrow$ Tap **"Idea Backlog & Notes"** | `navigation.navigate('IdeaList')` |
| **Ideas** | **Add / Edit Idea** | [`IdeaFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/IdeaFormScreen.tsx) | `AddEditIdea`<br>`BusinessStack` | **Idea List** $\rightarrow$ Tap **"+" New Idea** | `navigation.navigate('AddEditIdea', { id?: string })` |
| **CRM** | **Client CRM List & Details** | [`ClientListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/ClientListScreen.tsx), [`ClientDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/ClientDetailsScreen.tsx) | `ClientList`, `ClientDetails`<br>`BusinessStack` | **Business Dashboard** $\rightarrow$ Tap **"Clients & CRM"** | `navigation.navigate('ClientList')` |
| **CRM** | **Add / Edit Client** | [`ClientFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/ClientFormScreen.tsx) | `AddEditClient`<br>`BusinessStack` | **Client List** $\rightarrow$ Tap **"+" Add Client** | `navigation.navigate('AddEditClient', { id?: string })` |
| **Meetings**| **Meeting Calendar & Details**| [`MeetingCalendarScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/MeetingCalendarScreen.tsx), [`MeetingDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/MeetingDetailsScreen.tsx) | `MeetingCalendar`, `MeetingDetails`<br>`BusinessStack` | **Business Dashboard** $\rightarrow$ Tap **"Meeting Schedule"** | `navigation.navigate('MeetingCalendar')` |
| **Meetings**| **Add / Edit Meeting** | [`MeetingFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/MeetingFormScreen.tsx) | `AddEditMeeting`<br>`BusinessStack` | **Meeting Calendar** $\rightarrow$ Tap **"+" Schedule Meeting** | `navigation.navigate('AddEditMeeting', { id?: string })` |
| **Analytics**| **Business Analytics** | [`BusinessAnalyticsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/business/screens/BusinessAnalyticsScreen.tsx) | `BusinessAnalytics`<br>`BusinessStack` | **Business Dashboard** $\rightarrow$ Tap **"Revenue & Billables"** analytics | `navigation.navigate('BusinessAnalytics')` |

---

### 7. Entertainment & Media (`EntertainmentStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Domain Hub** | **Entertainment Dashboard** | [`EntertainmentDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/entertainment/screens/EntertainmentDashboardScreen.tsx) | `EntertainmentDashboard`<br>`EntertainmentStack` / `HomeStack` | **Home Tab** $\rightarrow$ Explore $\rightarrow$ Tap **Entertainment & Media** | `navigation.navigate('EntertainmentStack', { screen: 'EntertainmentDashboard' })` |
| **Library** | **Media Library** | [`MediaLibraryScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/entertainment/screens/MediaLibraryScreen.tsx) | `MediaLibrary`<br>`EntertainmentStack` | **Entertainment Dashboard** $\rightarrow$ Tap **"Media Library"** / Movies / Books | `navigation.navigate('MediaLibrary')` |
| **Details** | **Media Details** | [`MediaDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/entertainment/screens/MediaDetailsScreen.tsx) | `MediaDetails`<br>`EntertainmentStack` | **Media Library** $\rightarrow$ Tap on any movie / show / book poster | `navigation.navigate('MediaDetails', { id: string })` |
| **Form** | **Add / Edit Media** | [`MediaFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/entertainment/screens/MediaFormScreen.tsx) | `AddEditMedia`<br>`EntertainmentStack` | **Entertainment Dashboard** $\rightarrow$ Tap **"+" Add Media** | `navigation.navigate('AddEditMedia', { id?: string })` |
| **Tracker** | **Continue Watching** | [`ContinueWatchingScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/entertainment/screens/ContinueWatchingScreen.tsx) | `ContinueWatching`<br>`EntertainmentStack` | **Entertainment Dashboard** $\rightarrow$ Tap **"In Progress / Watch Next"** row | `navigation.navigate('ContinueWatching')` |
| **Favorites**| **Entertainment Favorites** | [`EntertainmentFavoritesScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/entertainment/screens/EntertainmentFavoritesScreen.tsx) | `Favorites`<br>`EntertainmentStack` | **Entertainment Dashboard** $\rightarrow$ Tap **"Hall of Fame"** favorites | `navigation.navigate('Favorites')` |
| **Analytics**| **Entertainment Statistics**| [`EntertainmentStatisticsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/entertainment/screens/EntertainmentStatisticsScreen.tsx) | `Statistics`<br>`EntertainmentStack` | **Entertainment Dashboard** $\rightarrow$ Tap **"Hours Consumed / Stats"** | `navigation.navigate('Statistics')` |

---

### 8. Food, Dining & Recipes (`FoodStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Domain Hub** | **Food Dashboard** | [`FoodDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/food/screens/FoodDashboardScreen.tsx) | `FoodDashboard`<br>`FoodStack` / `HomeStack` | **Home Tab** $\rightarrow$ Explore $\rightarrow$ Tap **Food & Dining** | `navigation.navigate('FoodStack', { screen: 'FoodDashboard' })` |
| **Recipes** | **Food Library / Recipes** | [`FoodLibraryScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/food/screens/FoodLibraryScreen.tsx) | `FoodLibrary`<br>`FoodStack` | **Food Dashboard** $\rightarrow$ Tap **"Recipes & Dishes"** | `navigation.navigate('FoodLibrary')` |
| **Details** | **Dish & Recipe Details** | [`FoodDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/food/screens/FoodDetailsScreen.tsx) | `FoodDetails`<br>`FoodStack` | **Food Library** $\rightarrow$ Tap on any dish card | `navigation.navigate('FoodDetails', { id: string })` |
| **Form** | **Add / Edit Food** | [`FoodFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/food/screens/FoodFormScreen.tsx) | `AddEditFood`<br>`FoodStack` | **Food Dashboard** $\rightarrow$ Tap **"+" Log Meal / Create Recipe** | `navigation.navigate('AddEditFood', { id?: string })` |
| **Dining** | **Dining Experience Details & Form** | [`ExperienceDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/food/screens/ExperienceDetailsScreen.tsx), [`ExperienceFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/food/screens/ExperienceFormScreen.tsx) | `ExperienceDetails`, `AddEditExperience`<br>`FoodStack` | **Food Dashboard** $\rightarrow$ Tap **"Restaurant Reviews"** | `navigation.navigate('ExperienceDetails', { id: string })` |
| **Wishlist** | **Restaurant Wishlist** | [`WishlistScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/food/screens/WishlistScreen.tsx) | `Wishlist`<br>`FoodStack` | **Food Dashboard** $\rightarrow$ Tap **"Must-Try Places"** wishlist | `navigation.navigate('Wishlist')` |
| **Favorites**| **Comfort Food & Favorites** | [`FavoritesScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/food/screens/FavoritesScreen.tsx) | `Favorites`<br>`FoodStack` | **Food Dashboard** $\rightarrow$ Tap **"Go-To Meals"** | `navigation.navigate('Favorites')` |
| **Analytics**| **Food & Macro Statistics** | [`FoodStatisticsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/food/screens/FoodStatisticsScreen.tsx) | `Statistics`<br>`FoodStack` | **Food Dashboard** $\rightarrow$ Tap **"Spend & Nutrition Breakdown"** | `navigation.navigate('Statistics')` |

---

### 9. Productivity, Planner & Habits (`ProductivityStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Domain Hub** | **Planner & Productivity** | [`ProductivityDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/productivity/screens/ProductivityDashboardScreen.tsx) | `PlannerScreen`<br>`ProductivityStack` / `HomeStack` | **Home Tab** $\rightarrow$ Explore $\rightarrow$ Tap **Productivity & Planner** | `navigation.navigate('ProductivityStack', { screen: 'PlannerScreen' })` |
| **Tasks** | **Task List & Inbox** | [`TaskListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/productivity/screens/TaskListScreen.tsx) | `TaskList`<br>`ProductivityStack` | **Planner Dashboard** $\rightarrow$ Tap **"Task List / Priority Inbox"** | `navigation.navigate('TaskList')` |
| **Habits** | **Daily Routines & Streaks** | [`RoutineScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/productivity/screens/RoutineScreen.tsx) | `RoutineScreen`<br>`ProductivityStack` | **Planner Dashboard** $\rightarrow$ Tap **"Daily Routines & Habits"** | `navigation.navigate('RoutineScreen')` |
| **Calendar** | **Events & Timeblocking** | [`EventsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/productivity/screens/EventsScreen.tsx) | `EventsScreen`<br>`ProductivityStack` | **Planner Dashboard** $\rightarrow$ Tap **"Calendar & Timeblocking"** | `navigation.navigate('EventsScreen')` |

---

### 10. Memories, Journals & Reflections (`MemoriesStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Domain Hub** | **Memory Dashboard** | [`MemoryDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/MemoryDashboardScreen.tsx) | `MemoryDashboard`<br>`MemoriesStack` / `HomeStack` | **Home Tab** $\rightarrow$ Explore $\rightarrow$ Tap **Memories & Journal** | `navigation.navigate('MemoriesStack', { screen: 'MemoryDashboard' })` |
| **Memories** | **Memory List & Details** | [`MemoryListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/MemoryListScreen.tsx), [`MemoryDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/MemoryDetailsScreen.tsx) | `MemoryList`, `MemoryDetails`<br>`MemoriesStack` | **Memory Dashboard** $\rightarrow$ Tap **"All Memories"** | `navigation.navigate('MemoryList')` |
| **Memories** | **Add / Edit Memory** | [`MemoryFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/MemoryFormScreen.tsx) | `AddEditMemory`<br>`MemoriesStack` | **Memory Dashboard** $\rightarrow$ Tap **"+" Capture Memory** | `navigation.navigate('AddEditMemory', { id?: string })` |
| **Albums** | **Photo Albums List & Details**| [`AlbumListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/AlbumListScreen.tsx), [`AlbumDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/AlbumDetailsScreen.tsx) | `AlbumList`, `AlbumDetails`<br>`MemoriesStack` | **Memory Dashboard** $\rightarrow$ Tap **"Photo Albums"** | `navigation.navigate('AlbumList')` |
| **Trophies** | **Life Achievements** | [`AchievementListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/AchievementListScreen.tsx), [`AchievementDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/AchievementDetailsScreen.tsx) | `AchievementList`, `AchievementDetails`<br>`MemoriesStack` | **Memory Dashboard** $\rightarrow$ Tap **"Life Milestones & Trophies"** | `navigation.navigate('AchievementList')` |
| **Journal** | **Journal Dashboard & Editor** | [`JournalDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/JournalDashboardScreen.tsx), [`JournalEditorScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/JournalEditorScreen.tsx) | `JournalDashboard`, `JournalEditor`<br>`MemoriesStack` | **Memory Dashboard** $\rightarrow$ Tap **"Diary & Journal"** $\rightarrow$ New Entry | `navigation.navigate('JournalDashboard')` |
| **Reflect** | **Guided Life Reflections** | [`ReflectionDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/ReflectionDashboardScreen.tsx) | `ReflectionDashboard`<br>`MemoriesStack` | **Memory Dashboard** $\rightarrow$ Tap **"Weekly / Monthly Reflections"** | `navigation.navigate('ReflectionDashboard')` |
| **Quotes** | **Quotes & Wisdom Library** | [`QuotesLibraryScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/QuotesLibraryScreen.tsx) | `QuotesLibrary`<br>`MemoriesStack` | **Memory Dashboard** $\rightarrow$ Tap **"Quotes Vault"** | `navigation.navigate('QuotesLibrary')` |
| **Vault** | **Encrypted Photo Vault** | [`PhotoVaultScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/memories/screens/PhotoVaultScreen.tsx) | `PhotoVault`<br>`MemoriesStack` | **Memory Dashboard** $\rightarrow$ Tap **"Private Photo Vault"** (Auth-Gated) | `navigation.navigate('PhotoVault')` |

---

### 11. Personal, Family & Health (`PersonalStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Domain Hub** | **Personal Dashboard** | [`PersonalDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personal/screens/PersonalDashboardScreen.tsx) | `PersonalDashboard`<br>`PersonalStack` / `HomeStack` | **Home Tab** $\rightarrow$ Explore $\rightarrow$ Tap **Personal, Family & Health** | `navigation.navigate('PersonalStack', { screen: 'PersonalDashboard' })` |
| **Family** | **Family Tree & Member Profiles** | [`FamilyListScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personal/screens/FamilyListScreen.tsx), [`PersonDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personal/screens/PersonDetailsScreen.tsx) | `FamilyList`, `PersonDetails`<br>`PersonalStack` | **Personal Dashboard** $\rightarrow$ Tap **"Family Members"** | `navigation.navigate('FamilyList')` |
| **Family** | **Add / Edit Family Member** | [`PersonFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personal/screens/PersonFormScreen.tsx) | `AddEditPerson`<br>`PersonalStack` | **Family List** $\rightarrow$ Tap **"+" Add Person** | `navigation.navigate('AddEditPerson', { id?: string })` |
| **Medical** | **Medical Health Dashboard** | [`MedicalDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personal/screens/MedicalDashboardScreen.tsx) | `MedicalDashboard`<br>`PersonalStack` | **Personal Dashboard** $\rightarrow$ Tap **"Medical Hub & Prescriptions"** | `navigation.navigate('MedicalDashboard')` |
| **Medical** | **Medical Record Details & Form** | [`MedicalRecordDetailsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personal/screens/MedicalRecordDetailsScreen.tsx), [`MedicalRecordFormScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personal/screens/MedicalRecordFormScreen.tsx) | `MedicalRecordDetails`, `AddEditMedical`<br>`PersonalStack` | **Medical Dashboard** $\rightarrow$ Tap on any lab test / prescription | `navigation.navigate('MedicalRecordDetails', { id: string })` |
| **Insurance**| **Insurance Policies Dashboard** | [`InsuranceDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personal/screens/InsuranceDashboardScreen.tsx) | `InsuranceDashboard`<br>`PersonalStack` | **Personal Dashboard** $\rightarrow$ Tap **"Health & Life Policies"** | `navigation.navigate('InsuranceDashboard')` |
| **Relations**| **Relationships & Anniversaries** | [`RelationshipDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personal/screens/RelationshipDashboardScreen.tsx) | `RelationshipDashboard`<br>`PersonalStack` | **Personal Dashboard** $\rightarrow$ Tap **"Anniversaries & Check-ins"** | `navigation.navigate('RelationshipDashboard')` |
| **Emergency**| **Emergency Contacts & SOS** | [`EmergencyContactsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personal/screens/EmergencyContactsScreen.tsx) | `EmergencyContacts`<br>`PersonalStack` | **Personal Dashboard** $\rightarrow$ Tap **"Emergency SOS & Medical ID"** | `navigation.navigate('EmergencyContacts')` |

---

### 12. Settings, Workspaces, Profile & Security (`SettingsStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **UI-05 / UI-06** | **Profile & Settings Overview** | [`SettingsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/settings/screens/SettingsScreen.tsx) | `SettingsScreen`<br>`SettingsStack` | **Bottom Tab 5 (Profile)** $\rightarrow$ Profile & System Settings Hub | `navigation.navigate('ProfileTab', { screen: 'SettingsScreen' })` |
| **UI-07** | **Account / Personal Info** | [`AccountScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/settings/screens/AccountScreen.tsx) | `AccountScreen`<br>`SettingsStack` | **Profile Tab** $\rightarrow$ Tap **"Account & Personal Info"** tile | `navigation.navigate('AccountScreen')` |
| **UI-08** | **Security & Biometrics** | [`SecurityDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/security/screens/SecurityDashboardScreen.tsx) | `SecurityDashboardScreen`<br>`SettingsStack` | **Profile Tab** $\rightarrow$ Tap **"Security & Biometrics"** Shield card | `navigation.navigate('SecurityDashboardScreen')` |
| **UI-09** | **Preferences / Personalization** | [`PersonalizationDashboardScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/personalization/screens/PersonalizationDashboardScreen.tsx) | `PersonalizationDashboard`<br>`SettingsStack` | **Profile Tab** $\rightarrow$ Tap **"Personalization Studio"** / Themes card | `navigation.navigate('PersonalizationDashboard')` |
| **UI-10** | **Workspace Settings** | [`WorkspaceSettingsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/workspaces/screens/WorkspaceSettingsScreen.tsx) | `WorkspaceSettingsScreen`<br>`SettingsStack` | **Profile Tab** $\rightarrow$ Tap **"Workspace Management"** $\rightarrow$ Settings | `navigation.navigate('WorkspaceSettingsScreen')` |
| **UI-11** | **Workspace Members** | [`WorkspaceMembersScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/workspaces/screens/WorkspaceMembersScreen.tsx) | `WorkspaceMembersScreen`<br>`SettingsStack` | **Profile Tab** $\rightarrow$ **Workspace Settings** $\rightarrow$ Tap **"Members & Collaborators"** | `navigation.navigate('WorkspaceMembersScreen')` |
| **UI-12** | **Create Workspace Wizard** | [`WorkspaceCreateScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/workspaces/screens/WorkspaceCreateScreen.tsx) | `WorkspaceCreateScreen`<br>`SettingsStack` | **Profile Tab** $\rightarrow$ **Workspace Settings** $\rightarrow$ Tap **"+ New Workspace"** | `navigation.navigate('WorkspaceCreateScreen')` |

---

### 13. AI Assistant & Universal Search (`AssistantStack`, `SearchStack`)

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Direct Navigation Call |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **AI Copilot** | **Conversational AI Intelligence** | [`ConversationScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/assistant/screens/ConversationScreen.tsx) | `ConversationScreen`<br>`AssistantStack` | **Bottom Tab 2 (LifeOS AI)** $\rightarrow$ Multimodal Conversational AI Copilot | `navigation.navigate('AITab', { screen: 'ConversationScreen' })` |
| **UI-04** | **Universal Global Search** | [`SearchHomeScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/search/screens/SearchHomeScreen.tsx) | `GlobalSearchHome`<br>`SearchStack` | **Bottom Tab 4 (Search)** or tap Search Bar on Home Dashboard | `navigation.navigate('SearchTab', { screen: 'GlobalSearchHome' })` |
| **Search** | **Search Results Screen** | [`SearchResultsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/search/screens/SearchResultsScreen.tsx) | `SearchResults`<br>`SearchStack` | **Universal Search** $\rightarrow$ Type query $\rightarrow$ Press Enter / Search | `navigation.navigate('SearchResults', { query: string })` |
| **Search** | **Search Diagnostics & Debugger** | [`SearchDiagnosticsScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/search/screens/SearchDiagnosticsScreen.tsx), [`DeveloperSearchScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/search/screens/DeveloperSearchScreen.tsx) | `SearchDiagnostics`, `DeveloperSearch`<br>`SearchStack` | **Search Hub** $\rightarrow$ Tap **"Index Diagnostics & Schema"** in footer | `navigation.navigate('SearchDiagnostics')` |

---

### 14. Authentication Gate & Global Intake Overlays

| UI Identifier | Screen Name | Code File Path | Route Key / Stack | In-App Reachability & User Flow | Trigger Invocation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Auth** | **Login & Authentication Gate** | [`LoginScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/auth/screens/LoginScreen.tsx) | `Login`<br>`AuthStack` | App Unauthenticated State $\rightarrow$ Email/Password & Biometrics Gate | `AuthStack (Automatic)` |
| **Auth** | **Onboarding Wizard** | [`OnboardingScreen.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/modules/onboarding/screens/OnboardingScreen.tsx) | `Onboarding`<br>`RootNavigator` | First App Launch / New Account Workspace Activation Wizard | `navigation.navigate('Onboarding')` |
| **Overlay** | **Quick Add Bottom Sheet** | [`QuickAddBottomSheet.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/shared/components/QuickAddBottomSheet.tsx) | Global Overlay Trigger | **Bottom Tab Center "+" Button** $\rightarrow$ Rapid Entity Intake Bottom Sheet | `setQuickAddVisible(true)` |
| **Overlay** | **Quick Capture Multimodal Modal** | [`QuickCaptureModal.tsx`](file:///c:/Users/hp/Desktop/LifeOS/frontend/src/core/capture/QuickCaptureModal.tsx) | Global Modal Trigger | Long-press Floating Trigger / Voice Memo / Camera OCR Scanner | `QuickCaptureModal.open()` |
