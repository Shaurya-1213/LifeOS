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

## 🎨 14. UI Reference Mapping Index (UI-01 through UI-28)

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
