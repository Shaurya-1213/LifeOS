# LifeOS Sprint 49 — Personalization & Intelligence Gap Register

## Overview
Register of identified personalization, temporal, intelligence, and proactive assistance gaps to be resolved in Sprint 49 or tracked for future roadmaps.

---

## 1. Sprint 49 In-Scope Target Gaps

| Gap ID | Component | Description | Planned Architecture |
|---|---|---|---|
| **GAP-P49-01** | Personal State | No unified, workspace-isolated, read-only derived personal state model | `PersonalStateService.ts` aggregating bounded domain metrics without data duplication |
| **GAP-P49-02** | Temporal Intelligence | Inability to detect morning/evening/weekday/weekend usage patterns | `TemporalPatternService.ts` with minimum sample thresholds (min 3 events) |
| **GAP-P49-03** | Daily Operating Plan | Daily briefing lacks structured 10-tier prioritization and explainable reasons | `DailyPlanService.ts` prioritizing critical, time-sensitive, and routine obligations |
| **GAP-P49-04** | Deterministic Ranking | Recommendation ranking lacks dynamic weight formula & feedback penalties | Centralized scoring: `urgency + importance + affinity + temporal + actionability - dismissalPenalty - repetitionPenalty - stalenessPenalty` |
| **GAP-P49-05** | Recommendation Lifecycle | Incomplete states (`VIEWED`, `ACCEPTED`, `COMPLETED`, `SNOOZED`, `IGNORED`, `EXPIRED`) | Extended `IntelligenceStatus` enum and feedback patch endpoints |
| **GAP-P49-06** | Proactive AI Assistant | AI Assistant cannot directly answer "What should I focus on today?" with grounded plan context | Extend `ContextBuilder` & `PromptBuilder` with personal state & daily plan |
| **GAP-P49-07** | Safe Automation Proposals | No automatic detection of repeatable life workflows | `AutomationOpportunityService.ts` providing proposal items requiring user approval |
| **GAP-P49-08** | Notification Intelligence | Risk of duplicate or low-value alert noise | Priority-based filtering, deduplication windows, and stale notification suppression |
| **GAP-P49-09** | Command Center 3.4 | Dashboard lacks structured Focus Now, Needs Attention, and Suggested Automation widgets | Command Center 3.4 operating surface integration |

---

## 2. Long-Term Roadmapped Capabilities (Sprint 50+)

| Capability | Complexity | Notes |
|---|---|---|
| **External CalDAV / Google Calendar Sync** | High | Real-time bi-directional external calendar sync |
| **Smart Voice Note Transcription** | High | Local Whisper speech-to-text for memory capture |
| **Document OCR File Parsing** | Medium | In-browser WebAssembly PDF/receipt OCR |
| **Autonomous Bank Feed Plaid Integration** | High | Requires external OAuth commercial infrastructure |
