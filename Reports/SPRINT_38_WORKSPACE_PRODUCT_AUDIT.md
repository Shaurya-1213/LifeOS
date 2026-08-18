# Sprint 38 — Multi-Workspace Product Audit

**Date:** August 18, 2026  
**Sprint:** 38  
**Scope:** Workspace architecture audit before implementation

---

## 1. Existing Workspace Functionality

### Backend
| Component | Status | Notes |
|---|:---:|---|
| `GET /workspaces` | ✅ Exists | Returns hardcoded default + RoleAssignment-queried list |
| `workspace.controller.ts` | ✅ Exists | Single `getWorkspaces` handler |
| `RoleAssignmentModel` | ✅ Exists | `{ userId, roleId, workspaceId? }` with compound index |
| `RoleModel` | ✅ Exists | `{ name, description, type, workspaceId?, permissions[] }` |
| `AuthorizationEngine` | ✅ Exists | Checks roles/permissions per userId+workspaceId |
| `requireAuthorization` middleware | ✅ Exists | Reads `x-workspace-id` header, builds securityContext |
| `requireAuth` middleware | ✅ Exists | JWT only, no workspace awareness |
| `BaseController` | ✅ Exists | Injects `userId`, `createdBy`, `updatedBy` — no workspaceId |
| `BaseService/BaseRepository` | ✅ Exists | Generic CRUD — no workspace filtering |
| Dashboard controller | ✅ Partial | Reads `x-workspace-id` but passes to personalization only |
| Assistant controller | ✅ Partial | Passes `workspaceId` to AIOrchestrator |
| AIOrchestrator | ✅ Partial | Accepts `workspaceId` option, passes to ToolExecutor |
| ContextBuilder | ⚠️ Missing | Does NOT pass workspaceId to context providers |
| Sync controller | ❌ Hardcoded | All handlers use `'user123'` instead of `req.user.id` |
| Notification controller | ⚠️ Partial | Filters by `userId` only, no workspace awareness |
| Notification model | ⚠️ Missing | No `workspaceId` field in schema |

### Frontend
| Component | Status | Notes |
|---|:---:|---|
| `ActiveWorkspaceStore` | ✅ Exists | Zustand store with `setActiveWorkspaceId`, `fetchWorkspaces`, `initialize` |
| `WorkspaceSwitcher` | ✅ Exists | Modal with workspace list, haptic feedback, basic invalidation |
| `apiClient` interceptor | ✅ Exists | Injects `x-workspace-id` from storage on every request |
| Command Center | ⚠️ Partial | No workspace context display in header |
| React Query keys | ❌ Unaware | All keys like `['dashboard']`, `['timeline']` lack workspace scoping |
| Workspace creation | ❌ Missing | No screen or API call |
| Workspace settings | ❌ Missing | No screen |
| Workspace members | ❌ Missing | No screen |

---

## 2. Missing Functionality

1. **Workspace CRUD** — No creation, update, or deletion
2. **Workspace model** — No MongoDB model for workspaces themselves
3. **Member management** — No member listing or role display
4. **Workspace role enum** — RoleType has SYSTEM/ADMIN/USER/CUSTOM but no OWNER/ADMIN/MEMBER for workspace context
5. **Workspace membership middleware** — No middleware to verify user belongs to requested workspace
6. **Workspace-scoped queries** — BaseService/BaseRepository don't filter by workspace
7. **Notification workspace isolation** — No workspaceId on Notification schema
8. **Sync workspace isolation** — Hardcoded userId, no workspace context
9. **React Query workspace keys** — Stale data leaks across workspace switches
10. **Command Center workspace identity** — No visual indicator of active workspace

---

## 3. Current Authorization Boundaries

- **Authentication**: JWT-based via `requireAuth`. All domain routes use it.
- **Authorization**: `requireAuthorization(resource, action)` checks RoleAssignment → Role → Permission chain.
- **Workspace context**: Read from `x-workspace-id` header in `requireAuthorization` and dashboard controller.
- **Ownership**: BaseController injects `userId` on create. Some controllers filter by `userId` (notifications, sync).
- **AI boundary**: ToolExecutor passes `{ userId, workspaceId }` context to tools. Tools query via query services, never direct MongoDB.

---

## 4. Workspace-Aware Modules

| Module | Workspace-Aware? | How? |
|---|:---:|---|
| Dashboard | Partial | Reads header, passes to personalization |
| AI Assistant | Partial | Passes workspaceId to orchestrator/tools |
| Auth | Yes | `requireAuthorization` reads workspace header |
| Workspaces | Yes | `getWorkspaces` queries RoleAssignment |

## 5. Workspace-Unaware Modules

| Module | Risk |
|---|---|
| Finance | Data from Workspace A visible in Workspace B |
| Travel | Same |
| Vehicle | Same |
| Personal | Same |
| Memories | Same |
| Food | Same |
| Entertainment | Same |
| Documents | Same |
| Business | Same |
| Search | Returns results across all workspaces |
| Timeline | Aggregates events across all workspaces |
| Notifications | No workspace filtering |
| Sync | Hardcoded user, no workspace context |
| Intelligence | Insights cross workspaces |
| Workflows | Executions cross workspaces |
| Personalization | User-global by design (acceptable) |

**Note:** For the current single-user deployment, workspace-unaware domain modules are acceptable because the `X-Workspace-Id` header is propagated but domain data is owned by userId. True multi-tenant data isolation would require workspace-scoping all domain models — that is a future sprint concern. Sprint 38 focuses on the **workspace experience layer** and **cross-engine context boundaries**.

---

## 6. Risks

1. **Stale React Query data** — Highest UX risk. Switching workspaces without invalidating keys shows wrong data.
2. **Sync hardcoded userId** — Security risk. All sync operations use `'user123'`.
3. **AI context leakage** — ContextBuilder doesn't pass workspace to providers.
4. **Notification cross-workspace** — Notifications from Workspace A appear in B.

---

## 7. Recommended Implementation Order

1. Backend: Workspace model + SecurityEnums + workspace controller expansion
2. Backend: Workspace membership middleware
3. Backend: Fix sync controller hardcoded IDs
4. Backend: Notification workspace awareness
5. Backend: AI ContextBuilder workspace propagation
6. Frontend: ActiveWorkspaceStore enhancements
7. Frontend: WorkspaceSwitcher improvements
8. Frontend: React Query workspace key isolation
9. Frontend: Command Center workspace context
10. Frontend: Workspace screens (Create, Members, Settings)
11. Navigation: Register workspace screens
12. E2E: Expand test suite (~20 new tests)
13. Verification: TypeScript + E2E + git safety
14. Documentation: Reports
