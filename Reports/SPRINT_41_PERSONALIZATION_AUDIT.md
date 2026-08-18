# LifeOS Sprint 41 — Personalization Engine 2.0 Audit & Strategy Report

## 1. Executive Summary
Personalization in LifeOS was upgraded in Sprint 41 from an isolated, per-workspace scoring model to **Personalization Engine 2.0**: a **user-global behavioral affinity model** with **workspace-contextual recommendation resolution**.

Personalization Engine 2.0 continuously learns user habits from multi-signal interactions—including Sprint 40's Activity history, Recently Viewed records, Favorites, Timeline interactions, and Dismissal feedback—while guaranteeing strict data privacy, zero model mutation from AI, and no internal mathematical weight leakage.

---

## 2. Multi-Signal Behavior Ingestion Model

### A. Signal Weight Matrix
The `BehaviorSignalProcessor` weights implicit and explicit user behaviors:

| Signal Type | Weight | Intent Type | Decayed Half-Life |
| :--- | :---: | :--- | :--- |
| `EntityCreated` | +0.6 | Explicit Content Creation | 30 Days |
| `EntityUpdated` | +0.4 | Explicit Modification | 30 Days |
| `EntityViewed` / `ActivityViewed` | +0.2 | Implicit Focus & Read | 30 Days |
| `FavoriteAdded` | +0.8 | Strong Explicit Affinity | 30 Days |
| `FavoriteRemoved` | -0.3 | Mild Affinity Correction | 30 Days |
| `TimelineInteracted` | +0.3 | Chronological Navigation | 30 Days |
| `InsightDismissed` | -0.5 | Explicit Negative Feedback | 30 Days |
| `SearchExecuted` | +0.3 | High Intent Discovery | 30 Days |

### B. Mathematical Decay Function
Signals decay exponentially over a 30-day half-life:
$$W(t) = W_{\text{base}} \cdot e^{-\lambda \Delta t}$$
Where $\lambda = \frac{\ln(2)}{30 \text{ days}} \approx 0.0231 \text{ day}^{-1}$.

---

## 3. User-Global Architecture with Workspace Context

```
               USER BEHAVIOR ACROSS WORKSPACES
        ┌───────────────────┼───────────────────┐
        ↓                   ↓                   ↓
  Personal Workspace   Work Workspace    Finance Workspace
        └───────────────────┼───────────────────┘
                            ↓
               USER-GLOBAL AFFINITY PROFILE
            (Affinities, Categories, Recency)
                            ↓
               WORKSPACE CONTEXTUAL RESOLUTION
         (Filters by Active Workspace Data & Perms)
```

1. **User-Global State**: User affinities for Travel, Vehicle, Finance, Personal, Memories, and Productivity follow the user across workspaces, allowing cross-domain intelligence without cross-workspace data leakage.
2. **Negative Feedback Attenuation**: When a user dismisses an insight, an `InsightDismissed` signal is recorded, attenuating future recommendation frequency for that specific pattern/domain without erasing baseline user preferences.
3. **Transparent Privacy Filter**: `PersonalizationPrivacyService` strips internal identifiers, raw Mongo ObjectIDs, and internal scoring matrices before sending context to the AI assistant or UI clients.

---

## 4. Verification & Status
- Multi-signal ingestion verified via `tests/e2e/personalization_2.e2e.ts`.
- Re-ranking of intelligence insights according to user domain affinities verified.
- Negative signal recording on dismiss verified without profile destruction.
- Sanitized personalization context verified.
