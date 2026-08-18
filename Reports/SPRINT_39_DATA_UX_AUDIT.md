# LifeOS Sprint 39 — Production-Grade Data Integrity & Workspace-Aware UX Audit

**Date:** August 18, 2026  
**Sprint:** 39  
**Scope:** Exhaustive audit of frontend and backend for data integrity, workspace query/mutation isolation, form validation, error handling, destructive actions, offline mutations, and hardcoded values.

---

## 1. Executive Summary

While Sprint 38 established the core multi-workspace foundation (Workspace model, role assignment, active workspace switching, and engine-level scoping for AI/Sync/Notifications), an in-depth audit of the codebase reveals that **domain-level entities and CRUD flows remain partially workspace-unaware and vulnerable to data leakage, stale cache reads, and unvalidated mutations**.

### Key Vulnerabilities & Deficiencies Identified:
1. **Workspace Query Isolation Gaps**: 10 out of 10 domain hook modules (`travel`, `vehicle`, `personal`, `memories`, `food`, `entertainment`, `finance`, `documents`, `business`, `productivity`) define query keys without `workspaceId`, causing stale cross-workspace data caches after switching.
2. **Screens Bypassing apiClient**: `security.endpoints.ts` and `productivity.api.ts` import raw `axios` or create standalone instances, completely bypassing the auth token and `X-Workspace-Id` interceptor.
3. **Hardcoded User & Workspace IDs in Backend**: 23 instances of hardcoded `'user123'` and `'workspace123'` found across `search.controller.ts`, `intelligence.controller.ts`, `timeline.controller.ts`, `workflow.controller.ts`, `graph.controller.ts`, `TimelineTool.ts`, `NotificationSearchProvider.ts`, `GraphSearchProvider.ts`, and `NotificationDashboardProvider.ts`.
4. **Backend BaseController Data Scoping**: `BaseController.ts` does not inject `workspaceId` on `create`, and `getAll`, `getById`, `update`, `delete` lack workspace/user isolation filters.
5. **Form Validation & UX Inconsistencies**: All major entity form screens (`TripFormScreen`, `VehicleFormScreen`, `PersonFormScreen`, `MemoryFormScreen`, `FoodFormScreen`, `MediaFormScreen`, `CompanyFormScreen`, `ProjectFormScreen`, `IdeaFormScreen`, `ClientFormScreen`, `MeetingFormScreen`, `DocumentFormScreen`) perform only superficial validation (checking if title/name is truthy) without field type, date, range, or format verification.
6. **Unsaved Changes Protection**: No shared unsaved-changes protection hook exists; users navigating away lose all entered form data silently.
7. **Offline Mutation Adoption**: `useOfflineMutation` (built in Sprint 33) is not used by any domain mutation hooks.
8. **Hardcoded Mock ObjectIds in Frontend**: `DocumentFormScreen`, `ClientFormScreen`, and `ProjectFormScreen` contain fallback IDs `'600000000000000000000001'`.

---

## 2. Workspace Query Key Audit

The following table documents the current query key state across all frontend API hooks:

| Module | File | Current Query Key Pattern | Status | Required Sprint 39 Standard |
|---|---|---|:---:|---|
| **Travel** | `modules/travel/api/hooks.ts` | `['travel', 'trips']`, `['travel', 'places']` | ❌ Unaware | `['travel', workspaceId, 'trips']` |
| **Vehicle** | `modules/vehicle/api/hooks.ts` | `['vehicle', 'vehicles']`, `['vehicle', 'services']` | ❌ Unaware | `['vehicle', workspaceId, 'vehicles']` |
| **Personal** | `modules/personal/api/hooks.ts` | `['personal', 'persons']`, `['personal', 'medicalRecords']` | ❌ Unaware | `['personal', workspaceId, 'persons']` |
| **Memories** | `modules/memories/api/hooks.ts` | `['memories', 'memory']`, `['memories', 'album']` | ❌ Unaware | `['memories', workspaceId, 'memory']` |
| **Food** | `modules/food/api/hooks.ts` | `['food', 'items']`, `['food', 'experiences']` | ❌ Unaware | `['food', workspaceId, 'items']` |
| **Entertainment** | `modules/entertainment/api/hooks.ts` | `['entertainment', 'media']` | ❌ Unaware | `['entertainment', workspaceId, 'media']` |
| **Finance** | `modules/finance/hooks/useFinance.ts` | `['finance', 'payments']`, `['finance', 'lent']` | ❌ Unaware | `['finance', workspaceId, 'payments']` |
| **Documents** | `modules/documents/api/hooks.ts` | `['documents', 'docs']`, `['documents', 'categories']` | ❌ Unaware | `['documents', workspaceId, 'docs']` |
| **Business** | `modules/business/api/hooks.ts` | `['business', 'companies']`, `['business', 'projects']` | ❌ Unaware | `['business', workspaceId, 'companies']` |
| **Productivity** | `modules/productivity/hooks/useProductivity.ts` | `['productivity', 'tasks']`, `['productivity', 'routines']` | ❌ Unaware | `['productivity', workspaceId, 'tasks']` |
| **Dashboard** | `modules/dashboard/api/hooks.ts` | `['dashboard', workspaceId]` | ✅ Scoped | Already workspace-scoped in Sprint 38 |
| **Timeline** | `modules/timeline/api/hooks.ts` | `['timeline', workspaceId, ...]` | ✅ Scoped | Already workspace-scoped in Sprint 38 |
| **Intelligence** | `modules/intelligence/api/hooks.ts` | `['intelligence', workspaceId, ...]` | ✅ Scoped | Already workspace-scoped in Sprint 38 |
| **Search** | `modules/search/api/hooks.ts` | `['globalSearch', workspaceId, ...]` | ✅ Scoped | Already workspace-scoped in Sprint 38 |
| **Notifications** | `modules/notifications/api/hooks.ts` | `['notifications', workspaceId, ...]` | ✅ Scoped | Already workspace-scoped in Sprint 38 |
| **Sync** | `modules/sync/api/hooks.ts` | `['sync', workspaceId, ...]` | ✅ Scoped | Already workspace-scoped in Sprint 38 |
| **Workflows** | `modules/workflows/api/hooks.ts` | `['workflows', workspaceId, ...]` | ✅ Scoped | Already workspace-scoped in Sprint 38 |

---

## 3. Network & apiClient Interceptor Audit

| File | Issue | Severity | Fix Required |
|---|---|:---:|---|
| `frontend/src/modules/security/api/security.endpoints.ts` | Imports raw `api from 'axios'`. Bypasses `Authorization` and `X-Workspace-Id` interceptors. | 🚨 High | Replace with `import { apiClient } from '@/core/api/client'` |
| `frontend/src/modules/productivity/api/productivity.api.ts` | Instantiates `axios.create({ baseURL: 'http://localhost:5000/api/v1' })`. Bypasses all interceptors and uses hardcoded URL. | 🚨 High | Replace with `import { apiClient } from '@/core/api/client'` |
| `frontend/src/modules/travel/api/travel.endpoints.ts` | Unused `import axios from 'axios'` | 🟡 Low | Clean up unused import |
| `frontend/src/modules/memories/api/memories.endpoints.ts` | Unused `import axios from 'axios'` | 🟡 Low | Clean up unused import |
| `frontend/src/modules/personal/api/personal.endpoints.ts` | Unused `import axios from 'axios'` | 🟡 Low | Clean up unused import |

---

## 4. Backend Hardcoded IDs & Scoping Audit

### 4.1 Hardcoded IDs Found in Backend Controllers & Services
1. **`search.controller.ts`**:
   - Line 29: `SearchPersonalizationService.applyPersonalization('workspace123', 'user123', response.topResults);`
   - Line 68: `SavedSearchModel.create({ ..., createdBy: 'user123' })`
   - Line 81: `SavedSearchModel.find({ createdBy: 'user123' })`
   - Line 91: `SearchAnalyticsService.logSearch(req.body, 'user123')`
   - Line 102: `SearchPreferencesModel.findOneAndUpdate({ userId: 'user123' }, ...)`
2. **`intelligence.controller.ts`**:
   - Line 151: `IntelligencePersonalizationService.personalizeInsights('workspace123', (req as any).user?.userId, data)`
   - Line 196: `IntelligencePersonalizationService.personalizeRecommendations('workspace123', (req as any).user?.userId, data)`
   - Lines 149, 161, 172, 183, 194: Reads `(req as any).user?.workspaceId` which is often undefined (should check `x-workspace-id` header or `req.securityContext`).
3. **`timeline.controller.ts`**:
   - Line 7: `const userId = 'user123';`
   - Line 21: `TimelineCollectionModel.find({ userId: 'user123' })`
4. **`workflow.controller.ts`**:
   - Lines 9, 18, 27, 38, 47: Hardcoded `userId: 'user123'` across all 5 workflow handlers.
5. **`graph.controller.ts`**:
   - Lines 10, 24, 34, 47, 57: Hardcoded `userId: 'user123'` across graph nodes, context, and re-indexing.
6. **AI Tools & Providers**:
   - `NotificationDashboardProvider.ts` (Line 7): `const userId = 'user123'`
   - `NotificationSearchProvider.ts` (Line 10): `userId: 'user123'`
   - `GraphSearchProvider.ts` (Line 10): `userId: 'user123'`
   - `TimelineTool.ts` (Line 12): `const userId = 'user123'`
   - `SyncTool.ts` (Line 12): `context?.userId || 'user123'`

### 4.2 BaseController & BaseModel Data Integrity
1. **`BaseModel.ts`**:
   - `baseSchemaFields` defines `createdBy`, `updatedBy`, `isDeleted`, `deletedAt`, but lacks `userId` and `workspaceId`.
   - **Recommendation**: Add `userId: { type: String, index: true }` and `workspaceId: { type: String, index: true }` to `baseSchemaFields`.
2. **`BaseController.ts`**:
   - `create`: Sets `userId`, `createdBy`, `updatedBy`, but does not set `workspaceId`.
   - `getAll`: Passes `req.query` without scoping to active user/workspace.
   - `getById`, `update`, `delete`: Do not verify ownership or workspace boundary.
   - **Recommendation**:
     - `create`: Inject `workspaceId: req.headers['x-workspace-id'] || 'default'`.
     - `getAll`: Filter by `{ $or: [{ userId: req.user?.id }, { createdBy: req.user?.id }, { userId: { $exists: false } }] }` and `workspaceId` (when specified).
     - `update`/`delete`: Enforce ownership verification or return 404/403.

---

## 5. Form Validation & UX State Audit

| Screen | Validation Quality | Loading State | Error Feedback | Unsaved Protection | Delete Confirmation |
|---|---|:---:|:---:|:---:|:---:|
| `TripFormScreen` | ⚠️ Title presence only | ✅ isSubmitting | ⚠️ Inline only | ❌ None | ✅ Alert in Detail |
| `VehicleFormScreen` | ⚠️ Brand/Model/Reg presence | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ✅ Alert in Detail |
| `PersonFormScreen` | ⚠️ First/Last name presence | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ❌ Missing in list |
| `MemoryFormScreen` | ⚠️ Title presence only | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ❌ Missing in list |
| `FoodFormScreen` | ⚠️ Name presence only | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ❌ Missing in list |
| `MediaFormScreen` | ⚠️ Title presence only | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ❌ Missing in list |
| `AddEditPaymentScreen` | ✅ Zod Schema | ❌ None passed | ❌ Silent failure | ❌ None | ❌ Missing in list |
| `DocumentFormScreen` | ⚠️ Title presence + mock ID | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ❌ Missing in list |
| `CompanyFormScreen` | ⚠️ Name presence only | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ❌ Missing in list |
| `ProjectFormScreen` | ⚠️ Title presence + mock ID | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ❌ Missing in list |
| `IdeaFormScreen` | ⚠️ Title presence only | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ❌ Missing in list |
| `ClientFormScreen` | ⚠️ Name presence + mock ID | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ❌ Missing in list |
| `MeetingFormScreen` | ⚠️ Title presence only | ✅ isSubmitting | ⚠️ Mutation error | ❌ None | ❌ Missing in list |

---

## 6. Delete Safety Audit

| Domain | Screen | Delete Action Location | Confirmation Prompt | Deleting Spinner | Post-Delete Feedback | Cache Invalidation |
|---|---|---|:---:|:---:|:---:|:---:|
| **Travel** | `TripDetailsScreen` | `EntityHeader.onDelete` | ✅ Alert | ✅ isDeleting | ❌ No toast | `travelKeys.trips()` only |
| **Vehicle** | `VehicleDetailsScreen` | `EntityHeader.onDelete` | ✅ Alert | ✅ isDeleting | ❌ No toast | `vehicleKeys.vehicles()` |
| **Personal** | `FamilyListScreen` | Swipe/Action | ❌ Missing | ❌ None | ❌ None | ❌ Stale |
| **Memories** | `MemoryDetailsScreen` | `EntityHeader.onDelete` | ⚠️ Partial | ❌ None | ❌ None | `memoryKeys.memory()` |
| **Food** | `FoodDetailsScreen` | `EntityHeader.onDelete` | ⚠️ Partial | ❌ None | ❌ None | `foodKeys.items()` |
| **Entertainment** | `MediaDetailsScreen` | `EntityHeader.onDelete` | ⚠️ Partial | ❌ None | ❌ None | `entertainmentKeys.media()` |
| **Finance** | `PaymentListScreen` | Row action | ❌ None | ❌ None | ❌ None | `['finance', 'payments']` |
| **Documents** | `DocumentDetailsScreen` | `EntityHeader.onDelete` | ⚠️ Partial | ❌ None | ❌ None | `documentKeys.documents()` |
| **Business** | `CompanyDetailsScreen` | `EntityHeader.onDelete` | ⚠️ Partial | ❌ None | ❌ None | `businessKeys.companies()` |

---

## 7. Offline Mutation Audit

- **Definition**: `frontend/src/modules/sync/hooks/useOfflineMutation.ts` exists and functions correctly.
- **Current Domain Adoption**: **0%** (0 out of 10 domains use `useOfflineMutation`).
- **Required Strategy for Sprint 39**:
  - Convert create/update mutations for high-priority local entities (`Memories`, `Travel`, `Personal`, `Vehicle`, `Food`, `Entertainment`, `Finance`) to support offline queuing with local optimistic feedback.

---

## 8. Unsaved Changes Protection Plan

- **Current State**: 0 screens protect against accidental navigation away from dirty forms.
- **Required Strategy for Sprint 39**:
  - Implement `frontend/src/shared/hooks/useUnsavedChanges.ts` utilizing `@react-navigation/native`'s `beforeRemove` event.
  - Integrate `useUnsavedChanges` into all 12 major CRUD form screens.

---

## 9. Recommended Sprint 39 Implementation Order

1. **Backend Base Scoping & Hardcoded ID Remediation**:
   - Update `BaseModel.ts` to include indexed `userId` and `workspaceId` fields in `baseSchemaFields`.
   - Update `BaseController.ts` to inject `workspaceId` on create, filter on `getAll`, and enforce ownership on `update`/`delete`.
   - Replace all 23 hardcoded `'user123'` / `'workspace123'` occurrences in `search`, `intelligence`, `timeline`, `workflows`, `graph`, and AI tools.
2. **Frontend Network & Interceptor Fix**:
   - Fix `security.endpoints.ts` and `productivity.api.ts` to strictly import and use `apiClient`.
   - Remove fallback mock ObjectIds (`'600000000000000000000001'`).
3. **Workspace Query Isolation (All 10 Domains)**:
   - Update query keys in `travel`, `vehicle`, `personal`, `memories`, `food`, `entertainment`, `finance`, `documents`, `business`, and `productivity` to include `workspaceId`.
4. **Form System Hardening & Unsaved Changes Protection**:
   - Build reusable `useUnsavedChanges` hook.
   - Standardize form validation, mutation error toasts, loading states, and unsaved changes protection across all 12 form screens.
5. **Delete Action Standardization**:
   - Standardize delete confirmation modals, "Deleting..." spinner state, and success toast feedback across all detail and list screens.
6. **Offline Mutation Integration**:
   - Wire `useOfflineMutation` into priority domain mutation hooks (`memories`, `travel`, `personal`, `vehicle`, `food`, `entertainment`, `finance`).
7. **Command Center & Workspace Settings Polish**:
   - Polish active workspace identity display in Command Center and refine Workspace Settings / Members experience.
8. **E2E Test Expansion (~16-20 New Tests)**:
   - Create `tests/e2e/data_integrity.e2e.ts`, `tests/e2e/workspace_switching.e2e.ts`, `tests/e2e/forms.e2e.ts`.
   - Target total passing tests: ~65–70.
9. **Final Verification & Documentation**:
   - Verify TypeScript (`backend` = 0 errors, `frontend` = 0 errors).
   - Verify E2E suite passes 100%.
   - Produce `SPRINT_39_IMPLEMENTATION_REPORT.md`, `SPRINT_39_TEST_REPORT.md`, `SPRINT_39_E2E_STRATEGY.md`.
