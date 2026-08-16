# LifeOS

A private, intelligent, multi-domain Personal Operating System.

---

## Repository Structure

```
LifeOS/
├── backend/       # Node.js / Express / MongoDB REST API & Background Engines
└── frontend/      # React Native / Expo Mobile Application
```

---

## Backend Development

The backend is built with Node.js, Express, MongoDB/Mongoose, and TypeScript.

### Setup & Typecheck

```bash
cd backend
npm install
npx tsc --noEmit
```

### Run Backend Locally

```bash
cd backend
npm run dev
```

The backend server runs on `http://localhost:5000` (API prefix: `/api/v1`).

---

## Frontend Development

The frontend is built with React Native, Expo, NativeWind, TanStack Query, and Zustand/Redux.

### Setup & Typecheck

```bash
cd frontend
npm install
npx tsc --noEmit
```

### Run Expo Development Server

```bash
cd frontend
npx expo start
```

---

## Module Overview

| Module | Description | Backend API | Frontend Stack |
|---|---|---|---|
| **Dashboard** | Command center & cross-domain aggregations | `/api/v1/dashboard` | `DashboardStack` |
| **Personal** | Identity, health records, relationships | `/api/v1/personal` | `PersonalStack` |
| **Travel** | Trips, itineraries, places, visited logs | `/api/v1/travel` | `TravelStack` |
| **Vehicle** | Fleet, maintenance, fuel, challans | `/api/v1/vehicle` | `VehicleStack` |
| **Food** | Restaurants, experiences, recipes, wishlist | `/api/v1/food` | `FoodStack` |
| **Entertainment** | Movies, series, anime, books, games, music | `/api/v1/entertainment` | `EntertainmentStack` |
| **Documents** | Document vault, categories, OCR text, tags | `/api/v1/documents` | `DocumentStack` |
| **Business** | Companies, projects, ideas lab, meetings, clients | `/api/v1/business` | `BusinessStack` |
| **Search** | Cross-domain unified search & suggestions | `/api/v1/search` | `SearchStack` |
| **Timeline** | Chronological event stream across modules | `/api/v1/timeline` | Global timeline |
| **Security** | Auth, RBAC, sessions, API keys, policies | `/api/v1/security` | `SecurityStore` |

---

## Architecture Principles

- **Separation of Concerns:** `backend/` and `frontend/` are independently maintainable packages.
- **Server State:** TanStack Query handles caching, background refetches, and mutations with cache invalidation.
- **UI Architecture:** Standardized Entity components (`EntityList`, `EntityCard`, `EntityDetail`, `EntityForm`, `EntityField`, `EntityHeader`, `RootLayout`).
- **Navigation:** React Navigation with `NavigationResolver` for cross-domain deep linking.
