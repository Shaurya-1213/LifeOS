# LifeOS Sprint 42 — Automation Architecture Audit Report

## 1. Executive Summary & Audit Scope
This audit reviews the current automation, workflow, event handling, condition evaluation, and AI planning architecture in LifeOS. The goal is to evolve the existing Workflow Engine into a **workspace-aware, event-driven, secure automation platform** without creating duplicate engines or violating core security boundaries.

---

## 2. Subsystem Audit & Identified Gaps

### A. Workflow & Trigger Models (`backend/src/modules/workflows/models/`)
- **Current State**:
  - `WorkflowModel`: Stored `userId`, `name`, `description`, `triggerIds`, `executionPolicy`, `actions`. Lacked explicit indexed `workspaceId`, structured multi-trigger schema (`MANUAL`, `SCHEDULED`, `EVENT`, `CONDITION`, `INTELLIGENCE`), and step-level confirmation metadata.
  - `TriggerRuleModel`: Supported basic `Event`, `Schedule`, `Manual`, `AI` strings without workspace scoping or typed trigger configuration schemas.
  - `WorkflowExecutionModel`: Tracked `executionId`, `userId`, `workflowId`, `status`. Lacked `workspaceId`, deterministic `idempotencyKey`, `confirmationPayload`, runtime `variables`, and structured `stepLogs`.
- **Sprint 42 Target**:
  - Add indexed `workspaceId` to all workflow and execution schemas.
  - Add structured `trigger` object (`type`, `eventName`, `schedule`, `conditions`, `enabled`).
  - Standardize execution statuses: `QUEUED`, `RUNNING`, `WAITING_CONFIRMATION`, `WAITING_FOR_NETWORK`, `COMPLETED`, `FAILED`, `CANCELLED`, `SKIPPED`.
  - Add `idempotencyKey` index for duplicate execution prevention.

### B. Condition Evaluation & Security Boundaries
- **Current State**:
  - `ConditionEvaluator.ts`: Stood as a placeholder stub returning `true`.
- **Gaps & Risks**:
  - Without a sandboxed condition evaluator, systems risk evaluating arbitrary code or raw MongoDB query objects from client payloads.
- **Sprint 42 Target**:
  - Implement `SafeConditionEvaluator`: A pure, sandboxed evaluation engine supporting operators (`equals`, `notEquals`, `greaterThan`, `lessThan`, `greaterThanOrEqual`, `lessThanOrEqual`, `contains`, `exists`, `in`) and logical operators (`AND`, `OR`, `NOT`).
  - Zero acceptance of raw MongoDB query objects from frontend payloads.

### C. Execution Engine & Multi-Step Action Chains (`backend/src/shared/services/workflows/`)
- **Current State**:
  - `AutomationEngine.ts`: Executed single or basic arrays of actions sequentially without runtime variable propagation between steps, retry exponential backoff, or confirmation gate pauses.
- **Gaps & Risks**:
  - Destructive actions (e.g. bulk archive/delete, financial transactions) could execute without human confirmation.
  - Duplicate triggers from EventBus or offline sync replays could fire actions repeatedly.
- **Sprint 42 Target**:
  - Runtime `WorkflowExecutionContext` with variable interpolation (`TemplateRenderer`).
  - `ConfirmationGateService` for `requiresConfirmation: true` actions.
  - Deterministic idempotency checking via `(workflowId + ':' + triggerEventId)`.
  - Bounded retry policy with exponential backoff for non-destructive actions.

### D. Scheduled Triggers & Centralized Scheduler
- **Current State**:
  - No background cron/interval runner existed for scheduled workflows.
- **Sprint 42 Target**:
  - Implement `WorkflowSchedulerService`: Centralized scheduler that periodically scans active `SCHEDULED` workflows, evaluates cron/interval windows, respects timezones, and prevents duplicate executions within the same window.

### E. AI Assistant Workflow Planning
- **Current State**:
  - `AutomationTool.ts` was a stub returning a proposed workflow message.
- **Sprint 42 Target**:
  - AI Assistant can propose structured workflow specifications from natural language.
  - AI is strictly prohibited from directly creating or executing workflows without explicit human approval.

---

## 3. Implementation Roadmap
1. Harden Mongoose models & interfaces.
2. Build safe execution primitives (`SafeConditionEvaluator`, `TemplateRenderer`, `ConfirmationGateService`).
3. Upgrade `AutomationEngine`, `TriggerEngine`, and `WorkflowSchedulerService`.
4. Register domain workflow action providers (Notification, Activity, Reminder, Intelligence, Entity Mutation).
5. Upgrade Workflow API & controller endpoints.
6. Upgrade frontend UI (`WorkflowScreens.tsx`, `WorkflowExecutionDetailsScreen.tsx`, `AutomationWidget.tsx`).
7. Implement 6 comprehensive E2E test suites (~155-160 total tests).
