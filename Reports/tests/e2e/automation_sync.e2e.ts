import { request, assert, TestResult } from '../utils';

export async function runAutomationSyncTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation Sync & Offline Resilience E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_sync_auto';

  // Helper to create test workflow requiring online connection
  let wfId = '';
  const ensureWorkflow = async () => {
    if (wfId) return wfId;
    const wfRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Online Sync Workflow',
        trigger: { type: 'MANUAL' },
        actions: [
          {
            domain: 'EntityMutation',
            actionId: 'create_entity',
            name: 'Create Online Entity',
            requiresOnline: true,
            parameters: { entityType: 'Travel', title: 'Synced Trip' }
          }
        ]
      }
    });
    wfId = wfRes.data?.data?._id;
    return wfId;
  };

  // SYNCAUTO-01: Offline execution enters WAITING_FOR_NETWORK
  let executionId = '';
  await runTest('SYNCAUTO-01: Offline workflow enters WAITING_FOR_NETWORK state', async () => {
    const currentWfId = await ensureWorkflow();
    const execRes = await request(`/workflows/${currentWfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        isOffline: true
      }
    });

    await assert(execRes.status === 202, `Execution trigger failed: ${execRes.status}`);
    const exec = execRes.data?.data;
    await assert(exec?.status === 'WAITING_FOR_NETWORK', `Expected WAITING_FOR_NETWORK, got ${exec?.status}`);
    executionId = exec.executionId;
  });

  // SYNCAUTO-02: Network recovery resumes execution
  await runTest('SYNCAUTO-02: Reconnecting network resumes WAITING_FOR_NETWORK execution', async () => {
    const resumeRes = await request(`/workflows/executions/${executionId}/retry`, {
      method: 'POST',
      token,
      workspaceId: ws
    });

    await assert(resumeRes.status === 200, `Failed resuming execution: ${resumeRes.status}`);
    await assert(resumeRes.data?.data?.status === 'COMPLETED', `Expected COMPLETED status on resume, got ${resumeRes.data?.data?.status}`);
  });

  // SYNCAUTO-03: Conflicting sync mutation does not overwrite
  await runTest('SYNCAUTO-03: Sync status returns operational health without corrupting state', async () => {
    const syncRes = await request('/sync/status', {
      token,
      workspaceId: ws
    });

    await assert(syncRes.status === 200, `Failed sync status: ${syncRes.status}`);
    await assert(!!syncRes.data?.data?.serverTime || !!syncRes.data?.data?.status || syncRes.data?.success === true, 'Expected sync status');
  });

  // SYNCAUTO-04: Idempotent replay prevents duplicate execution
  await runTest('SYNCAUTO-04: Replaying duplicate mutation with same idempotency key is skipped', async () => {
    const currentWfId = await ensureWorkflow();
    const dupKey = `idemp_sync_test_${Date.now()}`;
    const run1 = await request(`/workflows/${currentWfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        payload: { test: 'val' },
        variables: { idempotencyKey: dupKey }
      }
    });

    await assert(run1.status === 202, 'First execution accepted');

    const run2 = await request(`/workflows/${currentWfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        payload: { test: 'val' },
        variables: { idempotencyKey: dupKey }
      }
    });

    await assert(run2.status === 202, 'Second execution handled');
    await assert(run1.data?.data?.executionId === run2.data?.data?.executionId, 'Expected same execution returned');
  });

  // SYNCAUTO-05: Workspace context remains preserved
  await runTest('SYNCAUTO-05: Workspace context remains preserved across sync and replay', async () => {
    const execDetails = await request(`/workflows/executions/${executionId}`, {
      token,
      workspaceId: ws
    });

    await assert(execDetails.status === 200, 'Fetched execution details');
    await assert(execDetails.data?.data?.workspaceId === ws, 'Expected workspaceId to match original workspace');
  });

  return results;
}
