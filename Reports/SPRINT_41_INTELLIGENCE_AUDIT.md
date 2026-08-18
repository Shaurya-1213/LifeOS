# LifeOS Sprint 41 — Intelligence & Personalization Audit Report

## 1. Executive Summary & Audit Scope
This audit reviews the current state of LifeOS's Intelligence, Personalization, AI Context, Dashboard, Activity, and Notification layers to identify gaps, architectural friction, and upgrade paths for **Intelligence & Personalization 2.0**.

---

## 2. Current Subsystem Analysis

### A. Intelligence Layer (`backend/src/shared/services/intelligence/`, `backend/src/modules/intelligence/`)
- **Strengths**:
  - `IntelligenceEngine` has a pluggable provider architecture with `PromisePool.mapSettled` and concurrency boundaries.
  - `RecommendationEngine` derives recommendations from intelligence structures.
  - Basic `InsightModel`, `RecommendationModel`, `TrendModel`, `PatternModel`, `AnomalyModel` exist in MongoDB with workspace fields.
- **Identified Gaps & Weaknesses**:
  - **No Explanations**: Insights and recommendations lacked a structured `explanation` field ("Why is LifeOS showing me this?").
  - **Missing Real Domain Pattern Detectors**: Domain providers in `modules/*/providers/` were either empty or stubs without concrete pattern detection algorithms across Travel, Vehicle, Finance, Personal, Memories, and Productivity.
  - **No Lifecycle States**: Insights only had boolean `isDismissed`. Missing structured lifecycle states: `ACTIVE`, `DISMISSED`, `COMPLETED`, `EXPIRED`, `SNOOZED`.
  - **Deterministic Recommendation ID & Deduplication**: Lacked deterministic hashing across `(workspaceId, entityType, entityId, recommendationType)` causing duplicate notifications/widgets across renders.
  - **Priority Model**: Used unstructured strings (`'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'`) rather than standardized numeric `1..5` priority scale.

### B. Personalization Layer (`backend/src/shared/services/personalization/`, `backend/src/modules/personalization/`)
- **Strengths**:
  - `BehaviorSignalProcessor` implements a clean 30-day exponential half-life decay formula: $W_{decayed} = W_{base} \times e^{-\lambda t}$.
  - `PersonalizationPrivacyService` strips internal identifiers before feeding context to external consumers.
- **Identified Gaps & Weaknesses**:
  - **Workspace Scoping Misalignment**: Personalization profiles were stored with per-workspace documents instead of being **user-global** with **workspace-contextual intelligence resolution**.
  - **Signal Source Under-Utilization**: Signals were primarily derived from direct clicks/searches rather than integrating Sprint 40's rich Activity history, Favorites, and Recently Viewed queues.
  - **Negative Feedback Loop**: Dismissing an insight didn't apply negative weight attenuation to future recommendation frequency without destroying underlying domain affinity.

### C. AI Context & Command Center Integration
- **Strengths**:
  - `ContextBuilder` and `PromptBuilder` support modular context injection.
  - Sprint 40 added `ActivityContextProvider` for user actions.
- **Identified Gaps & Weaknesses**:
  - **Context Dumping**: Context gathered from all providers was concatenated into prompts without bounded relevance ranking.
  - **Missing Daily Brief**: No proactive morning summary aggregating timeline, priority notifications, and top actionable recommendations.
  - **Widget Visual Hierarchy**: `IntelligenceWidget` displayed generic text cards without explanation callouts, direct deep-link action buttons, or dismissal controls.

---

## 3. Required Enhancements for Sprint 41

1. **Domain Pattern Detectors**:
   - Travel: Upcoming trip within 7 days with missing itinerary items.
   - Vehicle: Mileage threshold proximity to maintenance intervals.
   - Finance: Spending velocity spikes in recurring categories.
   - Personal: Upcoming birthdays, anniversaries, or important dates within 5 days.
   - Memories: Clusters of un-albumed memories from the same timeframe/location.
   - Productivity: Repeatedly overdue or stalled tasks.

2. **Standardized Insight & Recommendation Structure**:
   - Fields: `id`, `workspaceId`, `domain`, `entityType`, `entityId`, `type`, `priority` (1-5), `title`, `explanation`, `recommendation`, `action`, `deepLink`, `createdAt`, `expiresAt`, `status`.

3. **User-Global Personalization with Workspace-Contextual Intelligence**:
   - User profile is global across workspaces (`userId`).
   - Intelligence calculations and pattern evaluation strictly filter by active `workspaceId`.

4. **Command Center 3.1 & Daily Brief**:
   - Introduce `DailyBriefCard` widget.
   - Upgrade `IntelligenceWidget` with explanation header, entity badge, primary action button, and dismiss action.
   - Upgrade `IntelligenceScreen.tsx` with tabs: *For You*, *Patterns*, *Recommendations*, *Dismissed* and domain filter chips.

5. **AI Assistant Context 2.0**:
   - ContextBuilder relevance ranking: Current Workspace Context -> Recent Activity -> Today's Timeline -> High Priority Notifications -> Active Insights (with explanations) -> Personalization -> Favorites & Recently Viewed.
   - Strict read-only invariant maintained.
