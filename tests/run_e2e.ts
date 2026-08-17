import { runAuthTests } from './e2e/auth.e2e';
import { runCoreJourneyTests } from './e2e/journeys.e2e';
import { runDomainCrudTests } from './e2e/crud.e2e';
import { runSyncAndResilienceTests } from './e2e/sync_resilience.e2e';
import { runWorkspaceSecurityTests } from './e2e/workspace.e2e';
import { runWorkspaceProductTests } from './e2e/workspace_product.e2e';
import { request, TestResult } from './utils';

async function main() {
  console.log('===============================================================');
  console.log('      LifeOS Sprint 38 — E2E Regression & Multi-Workspace Suite');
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

    // Suite 6: Multi-Workspace Product Experience & Collaboration
    console.log('▶ Running Multi-Workspace Product Experience E2E Tests...');
    const workspaceProductResults = await runWorkspaceProductTests(token);
    allResults.push(...workspaceProductResults);
  }

  // Summary
  console.log('\n===============================================================');
  console.log('                       TEST EXECUTION SUMMARY                  ');
  console.log('===============================================================\n');

  let passedCount = 0;
  let failedCount = 0;

  allResults.forEach((r, idx) => {
    const icon = r.passed ? '✅ PASS' : '❌ FAIL';
    console.log(`${(idx + 1).toString().padStart(2, ' ')}. [${icon}] ${r.suite} -> ${r.name} (${r.durationMs}ms)`);
    if (!r.passed && r.error) {
      console.log(`      Error: ${r.error}`);
    }
    if (r.passed) passedCount++;
    else failedCount++;
  });

  console.log('\n---------------------------------------------------------------');
  console.log(`TOTAL: ${allResults.length} | PASSED: ${passedCount} | FAILED: ${failedCount}`);
  console.log('---------------------------------------------------------------\n');

  if (failedCount > 0) {
    process.exit(1);
  } else {
    console.log('🎉 All LifeOS Sprint 38 E2E & Regression tests passed successfully!\n');
    process.exit(0);
  }
}

main().catch((err) => {
  console.error('Fatal test runner error:', err);
  process.exit(1);
});
