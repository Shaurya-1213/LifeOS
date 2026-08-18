# LifeOS Sprint 37 — Automated End-to-End Test Strategy

## 1. Executive Summary
This document establishes the end-to-end regression testing strategy for LifeOS. The suite provides high-speed, deterministic verification across authentication, all 9 product domains, cross-engine integrations, and multi-workspace boundaries.

---

## 2. Test Architecture & Framework Design

### Framework
- **Test Runner:** Custom TypeScript async execution runner (`tests/run_e2e.ts`).
- **Assertion Engine:** Fast deterministic assertion utilities (`tests/utils.ts`).
- **Target Runtime:** Node.js v20+ executing against the active backend server (`http://127.0.0.1:5000/api/v1`).

### Authentication & Security Strategy
- Automated tests authenticate via `/auth/login` using isolated test credentials (`admin@lifeos.com` / `password123` or dynamic test user).
- Bearer tokens are injected into request headers alongside `X-Workspace-Id` context.

### Test Data Isolation & Cleanup
- Test entities use the unique prefix `test_s37_` to avoid collisions with production or development records.
- Each CRUD suite cleans up test-generated entities during teardown.

### CI/CD Compatibility
- Fully headless execution compatible with `.github/workflows/ci.yml`.
- Runs via `npx ts-node tests/run_e2e.ts` without requiring external browser binaries or display servers.

---

## 3. Suite Organization

1. `tests/e2e/auth.e2e.ts`: Authentication, session persistence, invalid credentials, and logout.
2. `tests/e2e/journeys.e2e.ts`: Onboarding, Command Center, Global Search, Timeline, and Intelligence.
3. `tests/e2e/crud.e2e.ts`: Complete CRUD across Travel, Personal, Memories, Vehicle, Food, Entertainment, and Finance.
4. `tests/e2e/sync_resilience.e2e.ts`: Synchronization, offline queuing, conflict resolution, and AI assistant prompt execution.
5. `tests/e2e/workspace.e2e.ts`: Workspace switching, authorization boundaries, cross-workspace security isolation, and AI context boundaries.
