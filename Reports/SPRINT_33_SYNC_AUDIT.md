# LifeOS Sprint 33 — Synchronization & Offline Layer Audit

## 1. Executive Summary
This audit inspects the backend synchronization infrastructure and frontend offline state mechanisms to identify gaps between architectural definitions and runtime behavior.

---

## 2. Component Classification & Assessment

| Component | Layer | Classification | Assessment & Findings |
|---|---|---|---|
| **SyncEngine** | Backend | `FUNCTIONAL` | Server-side pull/push orchestrator with checkpoint tracking and batch logging. |
| **SyncProviderRegistry** | Backend | `FUNCTIONAL` | Domain sync provider registration and routing. |
| **ChangeDetector** | Backend | `FUNCTIONAL` | Queries domain providers for entities modified since `lastSyncedAt`. |
| **ConflictResolver** | Backend | `FUNCTIONAL` | Evaluates `LastWriteWins` and detects update/delete collisions. |
| **Sync Models** | Backend | `FUNCTIONAL` | `SyncCheckpoint`, `SyncLog`, and `SyncConflict` schemas and collections. |
| **Sync API Endpoints** | Backend | `FUNCTIONAL` | `/sync/status`, `/sync/push`, `/sync/pull`, `/sync/conflicts`, `/sync/resolve/:id`. |
| **StorageAdapter** | Frontend | `PARTIAL` | Basic synchronous string store in `client.ts`; needs standardized async `IStorageAdapter` with JSON parsing. |
| **SyncQueue** | Frontend | `MOCK/STUB` | Static `console.log` stub lacking queue management, persistence, retry counts, or serialization. |
| **SyncStatusManager** | Frontend | `MOCK/STUB` | Static `checkConnectivity` returning `true` without actual network event hooks or sync locks. |
| **SyncStore** | Frontend | `PARTIAL` | Zustand store with static `isOnline: true` and in-memory queue; lacks persistence and conflict metrics. |
| **React Query Hooks** | Frontend | `FUNCTIONAL` | `useSyncStatus`, `useSyncConflicts`, `usePushChanges` defined in `api/hooks.ts`. |
| **OfflineBanner** | Frontend | `PARTIAL` | Basic top banner, needs connection recovery indicator and non-blocking layout. |
| **SyncStatusCard** | Frontend | `PARTIAL` | Visual status card on Command Center; needs manual sync trigger and real queue counts. |
| **SyncDashboardScreen** | Frontend | `PARTIAL` | Static view with hardcoded "Pending Operations: 0". |
| **ConflictResolutionScreen** | Frontend | `MOCK/STUB` | Empty placeholder view with static text; needs conflict list and resolve actions. |

---

## 3. Sprint 33 Action Plan

1. **Phase 1:** Implement standardized `StorageAdapter.ts` in `frontend/src/core/storage/`.
2. **Phase 2:** Implement real persistent `SyncQueue.ts` with enqueue, dequeue, peek, retry, getPending, getFailed, getCount, and storage persistence.
3. **Phase 3 & 4:** Implement real network event detection (`navigator.onLine` / NetInfo hooks) and `SyncStatusManager` with concurrency locks and automatic sync on reconnect.
4. **Phase 5, 6 & 7:** Wire `SyncQueue` to `POST /sync/push`, handle `POST /sync/pull`, process `LastWriteWins` and surface conflicts to `ConflictResolutionScreen`.
5. **Phase 8:** Upgrade `OfflineBanner`, `SyncStatusCard`, `SyncDashboardScreen`, and `ConflictResolutionScreen`.
6. **Phase 9 & 10:** Create offline-aware mutation utility seamlessly integrating with React Query cache invalidations.
7. **Phase 11 & 12:** Enforce read-only AI SyncTool policy and ensure zero secret storage in offline mutation payloads.
