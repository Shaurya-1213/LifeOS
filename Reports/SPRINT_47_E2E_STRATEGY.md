# Sprint 47 — E2E Testing Strategy & Suite Architecture

## 1. Test Architecture Overview
Sprint 47 adds **13 dedicated user-journey E2E test suites** (Suites 51–63, comprising 79 tests) to the existing 50 suites (306 tests), expanding the test suite to **63 suites** and **385 total E2E tests**.

---

## 2. Test Suite Mapping

| Suite # | File Path | Scope & Scenarios | Test Count |
| :---: | :--- | :--- | :---: |
| **51** | `tests/e2e/onboarding_journey.e2e.ts` | Registration, default workspace, session validation (`ONBOARD-01..06`) | 6 |
| **52** | `tests/e2e/workspace_journey.e2e.ts` | Creation, listing, isolation, boundary check (`WSJ-01..06`) | 6 |
| **53** | `tests/e2e/domain_journey.e2e.ts` | 23 Domains CRUD, relations, capability matrix (`DOMJ-01..08`) | 8 |
| **54** | `tests/e2e/search_navigation_journey.e2e.ts`| Multi-domain search, deep-links, recently viewed (`NAVJ-01..06`) | 6 |
| **55** | `tests/e2e/command_center_journey.e2e.ts` | Widgets, daily brief, attention center (`CCJ-01..06`) | 6 |
| **56** | `tests/e2e/intelligence_action_journey.e2e.ts`| Patterns, recommendations, domain affinities (`INTJ-01..06`) | 6 |
| **57** | `tests/e2e/automation_user_journey.e2e.ts` | Multi-step workflows, conditions, confirmation gates (`AUTOJ-01..08`) | 8 |
| **58** | `tests/e2e/notification_action_journey.e2e.ts`| Notifications, read/dismiss status, scoping (`NOTJ-01..05`) | 5 |
| **59** | `tests/e2e/offline_user_journey.e2e.ts` | Mutation queue, batch push, conflict resolution (`OFFJ-01..06`) | 6 |
| **60** | `tests/e2e/ai_user_journey.e2e.ts` | Context assembly, reasoning, read-only boundary (`AIJ-01..06`) | 6 |
| **61** | `tests/e2e/error_recovery_journey.e2e.ts` | 5-state UI, soft delete, restore, permanent purge (`ERRJ-01..06`) | 6 |
| **62** | `tests/e2e/navigation_graph.e2e.ts` | Operational routes reachability & diagnostics (`GRAPH-01..05`) | 5 |
| **63** | `tests/e2e/accessibility_behavior.e2e.ts` | Structured error messages, semantic labels (`A11Y-01..05`) | 5 |

- **Sprint 45 Baseline Tests**: 266 tests (Suites 1–43)
- **Sprint 46 Performance Tests**: 40 tests (Suites 44–50)
- **Sprint 47 Product Journey Tests**: 79 tests (Suites 51–63)
- **Total Tests Executed by `tests/run_e2e.ts`**: **385 tests (100% PASS)**
