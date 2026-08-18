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

import { request, TestResult } from './utils';

async function main() {
  console.log('===============================================================');
  console.log(' LifeOS Sprint 42 — Advanced Automation, Triggers & Orchestration');
  console.log('===============================================================\n');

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
    const syncResults = await runSyncAndResilienceTests(token);
    allResults.push(...syncResults);

    // Suite 5: Multi-Workspace Security & Isolation
    console.log('▶ Running Multi-Workspace Security E2E Tests...');
    const workspaceResults = await runWorkspaceSecurityTests(token);
    allResults.push(...workspaceResults);

    // Suite 6: Workspace Product Scenarios
    console.log('▶ Running Workspace Product Scenarios E2E Tests...');
    const prodResults = await runWorkspaceProductTests(token);
    allResults.push(...prodResults);

    // Suite 7: Data Integrity & Security Isolation
    console.log('▶ Running Data Integrity & Security Isolation E2E Tests...');
    const integrityResults = await runDataIntegrityTests(token);
    allResults.push(...integrityResults);

    // Suite 8: Workspace Switching & Context
    console.log('▶ Running Workspace Switching & Multi-Context LifeCycle E2E Tests...');
    const switchResults = await runWorkspaceSwitchingTests(token);
    allResults.push(...switchResults);

    // Suite 9: Forms & Validation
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

    // Suite 12: Recently Viewed
    console.log('▶ Running Recently Viewed & Interaction History E2E Tests...');
    const rvResults = await runRecentlyViewedTests(token);
    allResults.push(...rvResults);

    // Suite 13: Data Lifecycle & Soft-Delete
    console.log('▶ Running Data Lifecycle & Soft-Delete E2E Tests...');
    const lifecycleResults = await runLifecycleTests(token);
    allResults.push(...lifecycleResults);

    // Suite 14: Command Center 3.0 & AI Activity Context
    console.log('▶ Running Command Center 3.0 & AI Activity Context E2E Tests...');
    const ccAiResults = await runCommandCenterAndAiTests(token);
    allResults.push(...ccAiResults);

    // Suite 15: Intelligence & Personalization 2.0
    console.log('▶ Running Intelligence & Personalization 2.0 E2E Tests...');
    const intel2Results = await runIntelligence2Tests(token);
    allResults.push(...intel2Results);

    // Suite 16: Personalization Engine 2.0
    console.log('▶ Running Personalization Engine 2.0 E2E Tests...');
    const per2Results = await runPersonalization2Tests(token);
    allResults.push(...per2Results);

    // Suite 17: AI Assistant Context 2.0
    console.log('▶ Running AI Assistant Context 2.0 E2E Tests...');
    const aiCtx2Results = await runAiContext2Tests(token);
    allResults.push(...aiCtx2Results);

    // Suite 18: Command Center 3.1 & Daily Brief
    console.log('▶ Running Command Center 3.1 & Daily Brief E2E Tests...');
    const cc2Results = await runCommandCenter2Tests(token);
    allResults.push(...cc2Results);

    // Suite 19: Automation Triggers & Events (Sprint 42)
    console.log('▶ Running Automation Triggers & Event Engine E2E Tests...');
    const trigResults = await runAutomationTriggersTests(token);
    allResults.push(...trigResults);

    // Suite 20: Automation Condition Engine (Sprint 42)
    console.log('▶ Running Automation Condition Engine E2E Tests...');
    const condResults = await runAutomationConditionsTests(token);
    allResults.push(...condResults);

    // Suite 21: Automation Execution & Multi-Step (Sprint 42)
    console.log('▶ Running Automation Execution & Multi-Step Engine E2E Tests...');
    const execResults = await runAutomationExecutionTests(token);
    allResults.push(...execResults);

    // Suite 22: Automation Security & Confirmation Gates (Sprint 42)
    console.log('▶ Running Automation Security & Confirmation Gates E2E Tests...');
    const secResults = await runAutomationSecurityTests(token);
    allResults.push(...secResults);

    // Suite 23: Automation AI Assistant Planning (Sprint 42)
    console.log('▶ Running Automation AI Assistant Planning E2E Tests...');
    const aiAutoResults = await runAutomationAiTests(token);
    allResults.push(...aiAutoResults);

    // Suite 24: Automation Offline & Resilience (Sprint 42)
    console.log('▶ Running Automation Offline & Resilience E2E Tests...');
    const offAutoResults = await runAutomationOfflineTests(token);
    allResults.push(...offAutoResults);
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
    console.log('\n🎉 All LifeOS Sprint 42 E2E & Full Regression tests passed successfully!\n');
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
