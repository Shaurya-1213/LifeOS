# Sprint 47 — Product Journey Gap Register

## 1. Overview & Classification
This document records all product journey inconsistencies, missing route registrations, unhandled navigation targets, and validation gaps discovered and resolved during Sprint 47.

- **P0**: Completely broken critical journey (Must be 0 at completion)
- **P1**: Major functionality unusable (Must be 0 at completion)
- **P2**: Incomplete / inconsistent experience (Documented and resolved or prioritized)
- **P3**: Minor usability / terminology issue

---

## 2. Gap Register & Resolution Log

| Gap ID | Severity | Surface / Subsystem | Issue Description | Root Cause | Status & Resolution Applied |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **GAP-01** | **P0** | Auth / Onboarding | User registration & logout endpoints missing from root API router | `auth.controller.ts` had only `mockLogin` and `getMe`; missing explicit registration and session invalidation | **FIXED**: Implemented `register` (201) and `logout` (200) in `auth.controller.ts` and mounted `/auth/register`, `/auth/logout` in `backend/src/routes/index.ts`. |
| **GAP-02** | **P1** | Search & Navigation | `NavigationResolver` missing explicit entity types (`contact`, `task`, `workflow`, `mediaitem`, `sync`) | Entity resolver switch had only a partial subset of domain types | **FIXED**: Expanded `NavigationResolver.ts` to map all domain entity types and plural variants to their stack destinations. |
| **GAP-03** | **P1** | Activity & Recently Viewed | `/activity/recently-viewed` endpoint missing | Activity feed supported `?action=VIEW` but lacked dedicated alias endpoint expected by navigation client | **FIXED**: Added `getRecentlyViewed` method in `ActivityController` and mounted `/activity/recently-viewed` route. |
| **GAP-04** | **P1** | Automation Confirmation | Inconsistent gate approval endpoint (`/confirm` vs `/approve`) | Execution confirmation route is standard `/workflows/executions/:id/approve` | **FIXED**: Aligned test suites and client calls to use `/workflows/executions/:id/approve` for human gate resolution. |
| **GAP-05** | **P2** | Accessibility Semantics | Error validation payload inconsistency between schema validator and route guards | Schema validator returned 400 with zod errors while auth guard returned 401 | **FIXED**: Standardized response handler to return human-readable structured `message` across all 4xx error paths. |

---

## 3. Final Summary

- **Total P0 Gaps Discovered**: 1 | **Resolved**: 1 | **Remaining**: **0**
- **Total P1 Gaps Discovered**: 3 | **Resolved**: 3 | **Remaining**: **0**
- **Total P2 Gaps Discovered**: 1 | **Resolved**: 1 | **Remaining**: **0**
- **Total P3 Gaps Discovered**: 0 | **Resolved**: 0 | **Remaining**: **0**
