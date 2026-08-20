import { runAuthTests } from './e2e/auth.e2e';
import { runCoreJourneyTests } from './e2e/journeys.e2e';
import { runDomainCrudTests } from './e2e/crud.e2e';
import { runSyncAndResilienceTests } from './e2e/sync_resilience.e2e';
import { runWorkspaceSecurityTests } from './e2e/workspace.e2e';
import { runWorkspaceProductTests } from './e2e/workspace_product.e2e';
import { runDataIntegrityTests } from './e2e/data_integrity.e2e';
import { runWorkspaceSwitchingTests } from './e2e/workspace_switching.e2e';
import { runFormsAndValidationTests } from './e2e/forms.e2e';
import { runActivityTests } from './e2e/activity.e2e';
import { runFavoritesTests } from './e2e/favorites.e2e';
import { runRecentlyViewedTests } from './e2e/recently_viewed.e2e';
import { runLifecycleTests } from './e2e/lifecycle.e2e';
import { runCommandCenterAndAiTests } from './e2e/command_center_ai.e2e';
import { runIntelligence2Tests } from './e2e/intelligence_2.e2e';
import { runPersonalization2Tests } from './e2e/personalization_2.e2e';
import { runAiContext2Tests } from './e2e/ai_context_2.e2e';
import { runCommandCenter2Tests } from './e2e/command_center_2.e2e';

// Sprint 42 Automation Suites
import { runAutomationTriggersTests } from './e2e/automation_triggers.e2e';
import { runAutomationConditionsTests } from './e2e/automation_conditions.e2e';
import { runAutomationExecutionTests } from './e2e/automation_execution.e2e';
import { runAutomationSecurityTests } from './e2e/automation_security.e2e';
import { runAutomationAiTests } from './e2e/automation_ai.e2e';
import { runAutomationOfflineTests } from './e2e/automation_offline.e2e';

// Sprint 43 Resilience & Recovery Suites
import { runEventReliabilityTests } from './e2e/event_reliability.e2e';
import { runAutomationRecoveryTests } from './e2e/automation_recovery.e2e';
import { runAutomationSyncTests } from './e2e/automation_sync.e2e';
import { runIntelligenceAutomationTests } from './e2e/intelligence_automation.e2e';
import { runAutomationLoopTests } from './e2e/automation_loop.e2e';
import { runObservabilityTests } from './e2e/observability.e2e';

// Sprint 44 Production Readiness & Observability Suites
import { runProductionHealthTests } from './e2e/production_health.e2e';
import { runObservabilityTracingTests } from './e2e/observability_tracing.e2e';
import { runSyncConflictsTests } from './e2e/sync_conflicts.e2e';
import { runSecurityAuditTests } from './e2e/security_audit.e2e';
import { runProductionSecurityTests } from './e2e/production_security.e2e';
import { runOperationalControlsTests } from './e2e/operational_controls.e2e';

// Sprint 45 Product Completeness & Cross-Domain Integration Suites
import { runProductCompletenessTests } from './e2e/product_completeness.e2e';
import { runCrossDomainPipelineTests } from './e2e/cross_domain_pipeline.e2e';
import { runLifecycleConsistencyTests } from './e2e/lifecycle_consistency.e2e';
import { runSearchNavigationTests } from './e2e/search_navigation.e2e';
import { runSyncCompletenessTests } from './e2e/sync_completeness.e2e';
import { runAiProductContextTests } from './e2e/ai_product_context.e2e';
import { runArchitectureHygieneTests } from './e2e/architecture_hygiene.e2e';

// Sprint 46 Performance, Scalability & Load Engineering Suites
import { runPerformanceBaselineTests } from './e2e/performance_baseline.e2e';
import { runDatabasePerformanceTests } from './e2e/database_performance.e2e';
import { runAutomationLoadTests } from './e2e/automation_load.e2e';
import { runSyncLoadTests } from './e2e/sync_load.e2e';
import { runIntelligenceLoadTests } from './e2e/intelligence_load.e2e';
import { runConcurrencyTests } from './e2e/concurrency.e2e';
import { runResourceStabilityTests } from './e2e/resource_stability.e2e';

// Sprint 47 End-to-End Product Experience & User Journey Suites
import { runOnboardingJourneyTests } from './e2e/onboarding_journey.e2e';
import { runWorkspaceJourneyTests } from './e2e/workspace_journey.e2e';
import { runDomainJourneyTests } from './e2e/domain_journey.e2e';
import { runSearchNavigationJourneyTests } from './e2e/search_navigation_journey.e2e';
import { runCommandCenterJourneyTests } from './e2e/command_center_journey.e2e';
import { runIntelligenceActionJourneyTests } from './e2e/intelligence_action_journey.e2e';
import { runAutomationUserJourneyTests } from './e2e/automation_user_journey.e2e';
import { runNotificationActionJourneyTests } from './e2e/notification_action_journey.e2e';
import { runOfflineUserJourneyTests } from './e2e/offline_user_journey.e2e';
import { runAiUserJourneyTests } from './e2e/ai_user_journey.e2e';
import { runErrorRecoveryJourneyTests } from './e2e/error_recovery_journey.e2e';
import { runNavigationGraphTests } from './e2e/navigation_graph.e2e';
import { runAccessibilityBehaviorTests } from './e2e/accessibility_behavior.e2e';

// Sprint 48 Personal Product Completeness Suites
import { runPersonalCompletenessTests } from './e2e/personal_completeness.e2e';
import { runDailyWorkflowsTests } from './e2e/daily_workflows.e2e';
import { runCrossDomainPersonalTests } from './e2e/cross_domain_personal.e2e';
import { runAiPersonalCapabilitiesTests } from './e2e/ai_personal_capabilities.e2e';
import { runAutomationOpportunitiesTests } from './e2e/automation_opportunities.e2e';

// Sprint 49 Personal Intelligence & Proactive Assistance Suites
import { runPersonalStateTests } from './e2e/personal_state.e2e';
import { runDailyPlanTests } from './e2e/daily_plan.e2e';
import { runRecommendationFeedbackTests } from './e2e/recommendation_feedback.e2e';
import { runProactiveIntelligenceTests } from './e2e/proactive_intelligence.e2e';
import { runAutomationOpportunityDetectorTests } from './e2e/automation_opportunity_detector.e2e';
import { runPersonalAITests } from './e2e/personal_ai.e2e';
import { runNotificationIntelligenceTests } from './e2e/notification_intelligence.e2e';
import { runCommandCenter34Tests } from './e2e/command_center_34.e2e';

// Sprint 50 Usability & Real-World Workflow Suites
import { runCommandCenter40Tests } from './e2e/command_center_40.e2e';
import { runQuickCaptureTests } from './e2e/quick_capture.e2e';
import { runSearchUXTests } from './e2e/search_ux.e2e';
import { runFormUXTests } from './e2e/form_ux.e2e';
import { runMobileUXTests } from './e2e/mobile_ux.e2e';
import { runNotificationUXTests } from './e2e/notification_ux.e2e';
import { runOfflineUXTests } from './e2e/offline_ux.e2e';
import { runRealWorldWorkflowsTests } from './e2e/real_world_workflows.e2e';

import { request, TestResult } from './utils';

async function main() {
  console.log('========================================================================');
  console.log(' LifeOS Sprint 50 — Personal OS Usability & Real-World Workflows        ');
  console.log('========================================================================\n');

  const allResults: TestResult[] = [];

  // Suite 1: Authentication & Sessions
  console.log('▶ Running Authentication & Session E2E Tests...');
  const authResults = await runAuthTests();
  allResults.push(...authResults);

  // Obtain Token for subsequent tests
  const loginRes = await request('/auth/login', {
    method: 'POST',
    body: { email: 'admin@lifeos.com', password: 'password123' },
  });
  const token = loginRes.data?.data?.token || '';

  if (!token) {
    console.error('❌ Failed to authenticate test admin user. Aborting authenticated suites.');
  } else {
    // Suite 2: Core User Journeys
    console.log('▶ Running Core User Journey E2E Tests...');
    const journeyResults = await runCoreJourneyTests(token);
    allResults.push(...journeyResults);

    // Suite 3: Domain CRUD
    console.log('▶ Running Domain CRUD Lifecycle E2E Tests...');
    const crudResults = await runDomainCrudTests(token);
    allResults.push(...crudResults);

    // Suite 4: Sync & AI Resilience
    console.log('▶ Running Sync & AI Resilience E2E Tests...');
    const syncResilienceResults = await runSyncAndResilienceTests(token);
    allResults.push(...syncResilienceResults);

    // Suite 5: Multi-Workspace Security
    console.log('▶ Running Multi-Workspace Security E2E Tests...');
    const wsResults = await runWorkspaceSecurityTests(token);
    allResults.push(...wsResults);

    // Suite 6: Workspace Product Scenarios
    console.log('▶ Running Workspace Product Scenarios E2E Tests...');
    const wsProductResults = await runWorkspaceProductTests(token);
    allResults.push(...wsProductResults);

    // Suite 7: Data Integrity & Security Isolation
    console.log('▶ Running Data Integrity & Security Isolation E2E Tests...');
    const dataIntegrityResults = await runDataIntegrityTests(token);
    allResults.push(...dataIntegrityResults);

    // Suite 8: Workspace Switching & Context Lifecycle
    console.log('▶ Running Workspace Switching & Multi-Context LifeCycle E2E Tests...');
    const wsSwitchResults = await runWorkspaceSwitchingTests(token);
    allResults.push(...wsSwitchResults);

    // Suite 9: Forms Validation & Delete Safety
    console.log('▶ Running Forms Validation & Delete Safety E2E Tests...');
    const formsResults = await runFormsAndValidationTests(token);
    allResults.push(...formsResults);

    // Suite 10: Unified Activity History
    console.log('▶ Running Unified Activity History E2E Tests...');
    const activityResults = await runActivityTests(token);
    allResults.push(...activityResults);

    // Suite 11: Favorites Management
    console.log('▶ Running Favorites Management E2E Tests...');
    const favoritesResults = await runFavoritesTests(token);
    allResults.push(...favoritesResults);

    // Suite 12: Recently Viewed & Interaction History
    console.log('▶ Running Recently Viewed & Interaction History E2E Tests...');
    const rvResults = await runRecentlyViewedTests(token);
    allResults.push(...rvResults);

    // Suite 13: Data Lifecycle & Soft-Delete
    console.log('▶ Running Data Lifecycle & Soft-Delete E2E Tests...');
    const lifeResults = await runLifecycleTests(token);
    allResults.push(...lifeResults);

    // Suite 14: Command Center 3.0 & Activity Context
    console.log('▶ Running Command Center 3.0 & AI Activity Context E2E Tests...');
    const ccResults = await runCommandCenterAndAiTests(token);
    allResults.push(...ccResults);

    // Suite 15: Intelligence & Personalization 2.0
    console.log('▶ Running Intelligence & Personalization 2.0 E2E Tests...');
    const intelResults = await runIntelligence2Tests(token);
    allResults.push(...intelResults);

    // Suite 16: Personalization Engine 2.0
    console.log('▶ Running Personalization Engine 2.0 E2E Tests...');
    const persResults = await runPersonalization2Tests(token);
    allResults.push(...persResults);

    // Suite 17: AI Assistant Context 2.0
    console.log('▶ Running AI Assistant Context 2.0 E2E Tests...');
    const aiCtxResults = await runAiContext2Tests(token);
    allResults.push(...aiCtxResults);

    // Suite 18: Command Center 3.1 & Daily Brief
    console.log('▶ Running Command Center 3.1 & Daily Brief E2E Tests...');
    const cc2Results = await runCommandCenter2Tests(token);
    allResults.push(...cc2Results);

    // Suite 19: Automation Triggers & Event Engine
    console.log('▶ Running Automation Triggers & Event Engine E2E Tests...');
    const trigResults = await runAutomationTriggersTests(token);
    allResults.push(...trigResults);

    // Suite 20: Automation Condition Engine
    console.log('▶ Running Automation Condition Engine E2E Tests...');
    const condResults = await runAutomationConditionsTests(token);
    allResults.push(...condResults);

    // Suite 21: Automation Execution & Multi-Step Engine
    console.log('▶ Running Automation Execution & Multi-Step Engine E2E Tests...');
    const execResults = await runAutomationExecutionTests(token);
    allResults.push(...execResults);

    // Suite 22: Automation Security & Confirmation Gates
    console.log('▶ Running Automation Security & Confirmation Gates E2E Tests...');
    const secResults = await runAutomationSecurityTests(token);
    allResults.push(...secResults);

    // Suite 23: Automation AI Assistant Planning
    console.log('▶ Running Automation AI Assistant Planning E2E Tests...');
    const aiAutoResults = await runAutomationAiTests(token);
    allResults.push(...aiAutoResults);

    // Suite 24: Automation Offline & Resilience
    console.log('▶ Running Automation Offline & Resilience E2E Tests...');
    const offAutoResults = await runAutomationOfflineTests(token);
    allResults.push(...offAutoResults);

    // Suite 25: Event Reliability & Deduplication (Sprint 43)
    console.log('▶ Running Event Reliability & Deduplication E2E Tests (Sprint 43)...');
    const evtResults = await runEventReliabilityTests(token);
    allResults.push(...evtResults);

    // Suite 26: Automation Recovery & Dead-Letter (Sprint 43)
    console.log('▶ Running Automation Recovery & Dead-Letter E2E Tests (Sprint 43)...');
    const recResults = await runAutomationRecoveryTests(token);
    allResults.push(...recResults);

    // Suite 27: Automation Sync & Offline Resilience (Sprint 43)
    console.log('▶ Running Automation Sync & Offline Resilience E2E Tests (Sprint 43)...');
    const syncAutoResults = await runAutomationSyncTests(token);
    allResults.push(...syncAutoResults);

    // Suite 28: Intelligence & Automation Integration (Sprint 43)
    console.log('▶ Running Intelligence & Automation Integration E2E Tests (Sprint 43)...');
    const intAutoResults = await runIntelligenceAutomationTests(token);
    allResults.push(...intAutoResults);

    // Suite 29: Automation Loop & Cascade Protection (Sprint 43)
    console.log('▶ Running Automation Loop & Cascade Protection E2E Tests (Sprint 43)...');
    const loopResults = await runAutomationLoopTests(token);
    allResults.push(...loopResults);

    // Suite 30: Automation Observability & Metrics (Sprint 43)
    console.log('▶ Running Automation Observability & Metrics E2E Tests (Sprint 43)...');
    const obsResults = await runObservabilityTests(token);
    allResults.push(...obsResults);

    // Suite 31: Production Health & Readiness (Sprint 44)
    console.log('▶ Running Production Health & Readiness E2E Tests (Sprint 44)...');
    const healthResults = await runProductionHealthTests(token);
    allResults.push(...healthResults);

    // Suite 32: Distributed Tracing & Structured Logging (Sprint 44)
    console.log('▶ Running Distributed Tracing & Structured Logging E2E Tests (Sprint 44)...');
    const traceResults = await runObservabilityTracingTests(token);
    allResults.push(...traceResults);

    // Suite 33: Sync Conflict Management (Sprint 44)
    console.log('▶ Running Sync Conflict Management & Resolution E2E Tests (Sprint 44)...');
    const conflictResults = await runSyncConflictsTests(token);
    allResults.push(...conflictResults);

    // Suite 34: Security Audit Trail 2.0 (Sprint 44)
    console.log('▶ Running Security Audit Trail 2.0 E2E Tests (Sprint 44)...');
    const secAuditResults = await runSecurityAuditTests(token);
    allResults.push(...secAuditResults);

    // Suite 35: Production Security & Backups (Sprint 44)
    console.log('▶ Running Production Security & Disaster Recovery E2E Tests (Sprint 44)...');
    const prodSecResults = await runProductionSecurityTests(token);
    allResults.push(...prodSecResults);

    // Suite 36: Automation Operational Controls (Sprint 44)
    console.log('▶ Running Automation Operational Controls & Lifecycle E2E Tests (Sprint 44)...');
    const opCtrlResults = await runOperationalControlsTests(token);
    allResults.push(...opCtrlResults);

    // Suite 37: Product Completeness & Domain Contracts (Sprint 45)
    console.log('▶ Running Product Completeness & Domain Contracts E2E Tests (Sprint 45)...');
    const compResults = await runProductCompletenessTests(token);
    allResults.push(...compResults);

    // Suite 38: Cross-Domain Pipeline & Event Flow (Sprint 45)
    console.log('▶ Running Cross-Domain Pipeline & Event Flow E2E Tests (Sprint 45)...');
    const pipeResults = await runCrossDomainPipelineTests(token);
    allResults.push(...pipeResults);

    // Suite 39: Lifecycle Consistency (Sprint 45)
    console.log('▶ Running Lifecycle Consistency Across Domains E2E Tests (Sprint 45)...');
    const lifeConsistResults = await runLifecycleConsistencyTests(token);
    allResults.push(...lifeConsistResults);

    // Suite 40: Search & Deep-Link Navigation (Sprint 45)
    console.log('▶ Running Search & Deep-Link Navigation E2E Tests (Sprint 45)...');
    const searchNavResults = await runSearchNavigationTests(token);
    allResults.push(...searchNavResults);

    // Suite 41: Sync Completeness (Sprint 45)
    console.log('▶ Running Sync Completeness Across Mutable Domains E2E Tests (Sprint 45)...');
    const syncCompResults = await runSyncCompletenessTests(token);
    allResults.push(...syncCompResults);

    // Suite 42: AI Product Context & Safety (Sprint 45)
    console.log('▶ Running AI Product Context & Safety Boundaries E2E Tests (Sprint 45)...');
    const aiProdResults = await runAiProductContextTests(token);
    allResults.push(...aiProdResults);

    // Suite 43: Architecture Hygiene & Platform Health (Sprint 45)
    console.log('▶ Running Architecture Hygiene & Platform Health E2E Tests (Sprint 45)...');
    const archHygieneResults = await runArchitectureHygieneTests(token);
    allResults.push(...archHygieneResults);

    // Suite 44: Performance Baseline & Latency Budgets (Sprint 46)
    console.log('▶ Running Performance Baseline & Latency Budgets E2E Tests (Sprint 46)...');
    const perfResults = await runPerformanceBaselineTests(token);
    allResults.push(...perfResults);

    // Suite 45: Database Performance & Query Profiling (Sprint 46)
    console.log('▶ Running Database Performance & Query Profiling E2E Tests (Sprint 46)...');
    const dbPerfResults = await runDatabasePerformanceTests(token);
    allResults.push(...dbPerfResults);

    // Suite 46: Automation Engine Load & Scalability (Sprint 46)
    console.log('▶ Running Automation Engine Load & Scalability E2E Tests (Sprint 46)...');
    const autoLoadResults = await runAutomationLoadTests(token);
    allResults.push(...autoLoadResults);

    // Suite 47: Sync Engine Load & Conflict Throughput (Sprint 46)
    console.log('▶ Running Sync Engine Load & Conflict Throughput E2E Tests (Sprint 46)...');
    const syncLoadResults = await runSyncLoadTests(token);
    allResults.push(...syncLoadResults);

    // Suite 48: Intelligence & Personalization Load (Sprint 46)
    console.log('▶ Running Intelligence & Personalization Load E2E Tests (Sprint 46)...');
    const intLoadResults = await runIntelligenceLoadTests(token);
    allResults.push(...intLoadResults);

    // Suite 49: Concurrency & Optimistic Locking (Sprint 46)
    console.log('▶ Running Concurrency, Race Conditions & Optimistic Locking E2E Tests (Sprint 46)...');
    const concResults = await runConcurrencyTests(token);
    allResults.push(...concResults);

    // Suite 50: Resource & Memory Stability (Sprint 46)
    console.log('▶ Running Resource & Memory Stability E2E Tests (Sprint 46)...');
    const resourceResults = await runResourceStabilityTests(token);
    allResults.push(...resourceResults);

    // Suite 51: Onboarding & Authentication Journey (Sprint 47)
    console.log('▶ Running Onboarding & Authentication User Journey E2E Tests (Sprint 47)...');
    const onboardResults = await runOnboardingJourneyTests(token);
    allResults.push(...onboardResults);

    // Suite 52: Workspace Lifecycle Journey (Sprint 47)
    console.log('▶ Running Workspace Lifecycle & Multi-Context Journey E2E Tests (Sprint 47)...');
    const wsJourneyResults = await runWorkspaceJourneyTests(token);
    allResults.push(...wsJourneyResults);

    // Suite 53: Core Domain Journeys & Capability Matrix (Sprint 47)
    console.log('▶ Running Core Domain Journeys & Capability Matrix E2E Tests (Sprint 47)...');
    const domJourneyResults = await runDomainJourneyTests(token);
    allResults.push(...domJourneyResults);

    // Suite 54: Search, Deep-Link & Navigation Journey (Sprint 47)
    console.log('▶ Running Search, Deep-Link & Navigation Journey E2E Tests (Sprint 47)...');
    const searchNavJourneyResults = await runSearchNavigationJourneyTests(token);
    allResults.push(...searchNavJourneyResults);

    // Suite 55: Command Center 3.3 Operating Surface (Sprint 47)
    console.log('▶ Running Command Center 3.3 Operating Surface Journey E2E Tests (Sprint 47)...');
    const ccJourneyResults = await runCommandCenterJourneyTests(token);
    allResults.push(...ccJourneyResults);

    // Suite 56: Intelligence to Recommendation & Action (Sprint 47)
    console.log('▶ Running Intelligence to Recommendation & Action Journey E2E Tests (Sprint 47)...');
    const intActionJourneyResults = await runIntelligenceActionJourneyTests(token);
    allResults.push(...intActionJourneyResults);

    // Suite 57: Automation User Journey & Multi-Step Engine (Sprint 47)
    console.log('▶ Running Automation User Journey & Multi-Step Engine E2E Tests (Sprint 47)...');
    const autoUserJourneyResults = await runAutomationUserJourneyTests(token);
    allResults.push(...autoUserJourneyResults);

    // Suite 58: Notification to Action & Completion (Sprint 47)
    console.log('▶ Running Notification to Action & Completion Journey E2E Tests (Sprint 47)...');
    const notifActionJourneyResults = await runNotificationActionJourneyTests(token);
    allResults.push(...notifActionJourneyResults);

    // Suite 59: Offline Resilience & Mutation Queue (Sprint 47)
    console.log('▶ Running Offline Resilience, Mutation Queue & Sync Journey E2E Tests (Sprint 47)...');
    const offlineJourneyResults = await runOfflineUserJourneyTests(token);
    allResults.push(...offlineJourneyResults);

    // Suite 60: AI Assistant Product Journey & Safety (Sprint 47)
    console.log('▶ Running AI Assistant Product Journey & Safety Boundaries E2E Tests (Sprint 47)...');
    const aiUserJourneyResults = await runAiUserJourneyTests(token);
    allResults.push(...aiUserJourneyResults);

    // Suite 61: Error Handling, Lifecycle & Recovery (Sprint 47)
    console.log('▶ Running Error Handling, Lifecycle & Recovery Journey E2E Tests (Sprint 47)...');
    const errRecoveryResults = await runErrorRecoveryJourneyTests(token);
    allResults.push(...errRecoveryResults);

    // Suite 62: Navigation Graph & Operational Routing (Sprint 47)
    console.log('▶ Running Navigation Graph & Operational Routing E2E Tests (Sprint 47)...');
    const navGraphResults = await runNavigationGraphTests(token);
    allResults.push(...navGraphResults);

    // Suite 63: Functional Accessibility & Semantics (Sprint 47)
    console.log('▶ Running Functional Accessibility & Semantics Behavior E2E Tests (Sprint 47)...');
    const a11yResults = await runAccessibilityBehaviorTests(token);
    allResults.push(...a11yResults);

    // Suite 64: Personal Product Completeness (Sprint 48)
    console.log('▶ Running Personal Product Completeness E2E Tests (Sprint 48)...');
    const personalCompResults = await runPersonalCompletenessTests(token);
    allResults.push(...personalCompResults);

    // Suite 65: Real-Life Daily Workflows (Sprint 48)
    console.log('▶ Running Real-Life Daily Workflows E2E Tests (Sprint 48)...');
    const dailyWorkflowResults = await runDailyWorkflowsTests(token);
    allResults.push(...dailyWorkflowResults);

    // Suite 66: Cross-Domain Personal Workflows (Sprint 48)
    console.log('▶ Running Cross-Domain Personal Workflows E2E Tests (Sprint 48)...');
    const crossDomainResults = await runCrossDomainPersonalTests(token);
    allResults.push(...crossDomainResults);

    // Suite 67: AI Personal Capabilities (Sprint 48)
    console.log('▶ Running AI Personal Capabilities E2E Tests (Sprint 48)...');
    const aiPersonalResults = await runAiPersonalCapabilitiesTests(token);
    allResults.push(...aiPersonalResults);

    // Suite 68: Personal Automation Opportunities (Sprint 48)
    console.log('▶ Running Personal Automation Opportunities E2E Tests (Sprint 48)...');
    const autoPersonalResults = await runAutomationOpportunitiesTests(token);
    allResults.push(...autoPersonalResults);

    // Suite 69: Personal State Model (Sprint 49)
    console.log('▶ Running Personal State Model E2E Tests (Sprint 49)...');
    const stateResults = await runPersonalStateTests(token);
    allResults.push(...stateResults);

    // Suite 70: Daily Operating Plan (Sprint 49)
    console.log('▶ Running Daily Operating Plan E2E Tests (Sprint 49)...');
    const dailyPlanResults = await runDailyPlanTests(token);
    allResults.push(...dailyPlanResults);

    // Suite 71: Recommendation Ranking & Feedback (Sprint 49)
    console.log('▶ Running Recommendation Ranking & Feedback E2E Tests (Sprint 49)...');
    const recFeedbackResults = await runRecommendationFeedbackTests(token);
    allResults.push(...recFeedbackResults);

    // Suite 72: Proactive Intelligence Signals (Sprint 49)
    console.log('▶ Running Proactive Intelligence Signals E2E Tests (Sprint 49)...');
    const proIntResults = await runProactiveIntelligenceTests(token);
    allResults.push(...proIntResults);

    // Suite 73: Automation Opportunity Detection (Sprint 49)
    console.log('▶ Running Automation Opportunity Detection E2E Tests (Sprint 49)...');
    const autoOpResults = await runAutomationOpportunityDetectorTests(token);
    allResults.push(...autoOpResults);

    // Suite 74: Proactive Personal AI Assistant (Sprint 49)
    console.log('▶ Running Proactive Personal AI Assistant E2E Tests (Sprint 49)...');
    const personalAIResults = await runPersonalAITests(token);
    allResults.push(...personalAIResults);

    // Suite 75: Notification Intelligence & Filtering (Sprint 49)
    console.log('▶ Running Notification Intelligence & Filtering E2E Tests (Sprint 49)...');
    const notiIntResults = await runNotificationIntelligenceTests(token);
    allResults.push(...notiIntResults);

    // Suite 76: Command Center 3.4 Operating Surface (Sprint 49)
    console.log('▶ Running Command Center 3.4 Operating Surface E2E Tests (Sprint 49)...');
    const cc34Results = await runCommandCenter34Tests(token);
    allResults.push(...cc34Results);

    // Suite 77: Command Center 4.0 Operating Surface (Sprint 50)
    console.log('▶ Running Command Center 4.0 Operating Surface E2E Tests (Sprint 50)...');
    const cc40Results = await runCommandCenter40Tests(token);
    allResults.push(...cc40Results);

    // Suite 78: Quick Capture System (Sprint 50)
    console.log('▶ Running Quick Capture System E2E Tests (Sprint 50)...');
    const qcResults = await runQuickCaptureTests(token);
    allResults.push(...qcResults);

    // Suite 79: Global Search 2.0 UX (Sprint 50)
    console.log('▶ Running Global Search 2.0 UX E2E Tests (Sprint 50)...');
    const searchUXResults = await runSearchUXTests(token);
    allResults.push(...searchUXResults);

    // Suite 80: Form UX & Validation Standardization (Sprint 50)
    console.log('▶ Running Form UX & Validation Standardization E2E Tests (Sprint 50)...');
    const formUXResults = await runFormUXTests(token);
    allResults.push(...formUXResults);

    // Suite 81: Mobile UX & Responsive Interaction (Sprint 50)
    console.log('▶ Running Mobile UX & Responsive Interaction E2E Tests (Sprint 50)...');
    const mobileUXResults = await runMobileUXTests(token);
    allResults.push(...mobileUXResults);

    // Suite 82: Notification UX & Actionability (Sprint 50)
    console.log('▶ Running Notification UX & Actionability E2E Tests (Sprint 50)...');
    const notiUXResults = await runNotificationUXTests(token);
    allResults.push(...notiUXResults);

    // Suite 83: Offline UX & Sync Status (Sprint 50)
    console.log('▶ Running Offline UX & Sync Status Presentation E2E Tests (Sprint 50)...');
    const offUXResults = await runOfflineUXTests(token);
    allResults.push(...offUXResults);

    // Suite 84: Real-World Personal LifeOS Workflows (Sprint 50)
    console.log('▶ Running Real-World Personal LifeOS Workflows E2E Tests (Sprint 50)...');
    const realWorkflowsResults = await runRealWorldWorkflowsTests(token);
    allResults.push(...realWorkflowsResults);
  }

  // Summary
  console.log('\n---------------------------------------------------------------');
  let passedCount = 0;
  let failedCount = 0;

  allResults.forEach((res, i) => {
    const idx = (i + 1).toString().padStart(3, ' ');
    if (res.passed) {
      passedCount++;
      console.log(`${idx}. [✅ PASS] ${res.suite} -> ${res.name} (${res.durationMs}ms)`);
    } else {
      failedCount++;
      console.log(`${idx}. [❌ FAIL] ${res.suite} -> ${res.name} (${res.durationMs}ms)`);
      if (res.error) console.log(`      Error: ${res.error}`);
    }
  });

  console.log('---------------------------------------------------------------');
  console.log(`TOTAL: ${allResults.length} | PASSED: ${passedCount} | FAILED: ${failedCount}`);
  console.log('---------------------------------------------------------------');

  if (failedCount === 0) {
    console.log('\n🎉 All LifeOS Sprint 45 Product Completeness & Integration tests passed successfully!\n');
    process.exit(0);
  } else {
    console.error(`\n💥 ${failedCount} test(s) failed.\n`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Fatal error running tests:', err);
  process.exit(1);
});
