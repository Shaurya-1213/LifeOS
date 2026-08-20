# Sprint 47 — Search, Deep-Link & Navigation Journey Audit

## 1. Search to Action Journey

```mermaid
graph TD
    A[User enters query in Global Search] --> B[SearchController / EntityRegistry]
    B --> C[Workspace-Scoped Query Execution]
    C --> D[Top Results + Domain Grouping]
    D --> E[NavigationResolver resolves EntityType & EntityId]
    E --> F[Deep-Link to Domain Screen]
    F --> G[ActivityService records VIEW event]
    G --> H[Recently Viewed Cache Updates]
```

---

## 2. Test Verification Matrix (`NAVJ-01` to `NAVJ-06`)

| Test ID | Scenario | Verification Method | Status |
| :--- | :--- | :--- | :--- |
| **NAVJ-01** | Multi-Domain Search | `GET /search?q=Lighthouse` returns indexed tasks, trips, contacts | **PASS** |
| **NAVJ-02** | Workspace Scoping | Searching from foreign workspace returns 0 results for private entities | **PASS** |
| **NAVJ-03** | Interaction Cache Update | Navigating to entity triggers `POST /activity/view` and populates Recently Viewed | **PASS** |
| **NAVJ-04** | Missing Entity Fallback | Navigating to nonexistent ID returns clean 404 response without UI crash | **PASS** |
| **NAVJ-05** | Special Characters | Regex metacharacters (`!@#$%^&*()_+{}[]|`) are sanitized safely | **PASS** |
| **NAVJ-06** | Saved Search Bookmarks | `POST /search/saved` persists pinned filter parameters | **PASS** |

---

## 3. NavigationResolver Enhancements
- `frontend/src/modules/search/navigation/NavigationResolver.ts` maps all 23 domain entity types to their respective tab stacks (`Travel`, `Personal`, `Memories`, `Vehicle`, `PlannerTab`, `Business`, `Documents`, `Food`, `Entertainment`, `SettingsTab`).
- Supports plural variants (`documents`, `notifications`, `sync`, `conflict`).
