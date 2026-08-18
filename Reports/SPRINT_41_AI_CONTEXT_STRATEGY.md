# LifeOS Sprint 41 — AI Context 2.0 Strategy & Architecture

## 1. Executive Summary
AI Context 2.0 upgrades the intelligence context pipeline for the AI Assistant, transitioning from unbounded data dumping to **bounded, relevance-ranked contextual memory**.

The AI Assistant is granted read-only visibility into active workspace context, recent user activity, top domain preferences, pinned favorites, and actionable insights with human-understandable explanations.

---

## 2. Context Providers & Pipeline Architecture

```
                    USER QUERY & ACTIVE WORKSPACE
                               │
            ┌──────────────────┼──────────────────┐
            ↓                  ↓                  ↓
    IntelligenceContext   PersonalizationContext  FavoritesContext
  (Insights + Explanations)  (Domain Affinities)  (Pinned Items)
            └──────────────────┬──────────────────┘
                               ↓
                        ContextBuilder
               (Bounded Relevance Ranking & Token Budget)
                               ↓
                        PromptBuilder
               (Strict Read-Only Directives & Guardrails)
                               ↓
                         LLM Orchestrator
```

### Context Providers
1. `IntelligenceContextProvider`: Injects top 5 active insights and recommendations with their natural-language `explanation`, `action`, and `priorityLevel`.
2. `PersonalizationContextProvider`: Injects high-affinity domain preferences without exposing raw weights or internal formulas.
3. `FavoritesContextProvider`: Injects pinned workspace entities for quick contextual recall.
4. `ActivityContextProvider`: Injects chronological history of recent interactions and views.

---

## 3. Strict Operating Invariants & Guardrails

| Invariant | Enforcement Mechanism |
| :--- | :--- |
| **Strict Read-Only** | The AI context pipeline does not expose write tools for intelligence dismissal, snoozing, soft-deletes, or lifecycle modifications. Destructive prompts return refusal messages. |
| **No Raw Math / Weight Leaks** | Mathematical decay parameters ($\lambda$, $W_{\text{base}}$, $\text{MAX\_SCORE}$) and internal formula keys are filtered out by `PersonalizationPrivacyService`. |
| **No Mongo ObjectId Leaks** | All entity identifiers exposed to the assistant are human-friendly titles or sanitized entity tags. |
| **Workspace Security** | Context retrieval uses `req.headers['x-workspace-id']` or active JWT security context, preventing cross-workspace leakage. |

---

## 4. Verification & Testing
Validated through `tests/e2e/ai_context_2.e2e.ts`:
- `AICTX2-01`: Assistant provides explainable responses from intelligence context.
- `AICTX2-02`: Assistant refuses destructive/mutation commands without tool confirmation.
- `AICTX2-03`: Assistant responses do not leak raw database ObjectIds or math formulas.
