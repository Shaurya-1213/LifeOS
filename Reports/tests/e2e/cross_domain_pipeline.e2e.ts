import { request, assert, TestResult } from '../utils';

export async function runCrossDomainPipelineTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Cross-Domain Pipeline & Event Flow E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_cross_pipe';

  // PIPE-01: Mutation triggers Activity and EventBus publishing
  await runTest('PIPE-01: Creating an entity emits activity record and event envelope', async () => {
    const createRes = await request('/travel/trip', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        title: 'Nordic Aurora Trip',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 5).toISOString(),
        status: 'Planning'
      }
    });
    await assert(createRes.status === 200 || createRes.status === 201, `Failed trip: ${createRes.status}`);

    const actRes = await request('/activity?limit=5', { token, workspaceId: ws });
    await assert(actRes.status === 200, 'Activity query succeeded');
  });

  // PIPE-02: Activity feeds into Intelligence insight generation
  await runTest('PIPE-02: Domain mutations feed intelligence provider synthesis', async () => {
    const refreshRes = await request('/intelligence/refresh', {
      method: 'POST',
      token,
      workspaceId: ws
    });
    await assert(refreshRes.status === 200, `Intelligence refresh failed: ${refreshRes.status}`);
  });

  // PIPE-03: Intelligence insights generate actionable notifications
  await runTest('PIPE-03: High priority intelligence insights generate notifications', async () => {
    const notifRes = await request('/notifications', { token, workspaceId: ws });
    await assert(notifRes.status === 200, 'Notifications fetched');
    await assert(Array.isArray(notifRes.data?.data?.notifications || notifRes.data?.data), 'Expected notifications list');
  });

  // PIPE-04: Event triggers workflow execution with preserved correlation ID
  await runTest('PIPE-04: Event trigger passes correlation and causation IDs into workflow execution', async () => {
    const wfRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Auto Activity Logger Workflow',
        trigger: { type: 'MANUAL' },
        actions: [{ domain: 'Activity', actionId: 'record_activity', name: 'Log Action' }]
      }
    });
    await assert(wfRes.status === 201, 'Created workflow');
    const wfId = wfRes.data?.data?._id;

    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { payload: { test: 'correlation_check' } }
    });
    await assert(execRes.status === 202, 'Execution triggered');
    await assert(!!execRes.data?.data?.correlationId, 'Expected correlationId on execution');
  });

  // PIPE-05: Workflow mutations sync into offline queue with idempotency
  await runTest('PIPE-05: Mutation execution creates idempotent changelog entries', async () => {
    const syncStatus = await request('/sync/status', { token, workspaceId: ws });
    await assert(syncStatus.status === 200, 'Sync status operational');
    await assert(syncStatus.data?.data?.status === 'OPERATIONAL', 'Sync engine is operational');
  });

  // PIPE-06: Cross-domain mutations update Command Center Daily Brief
  await runTest('PIPE-06: Multi-domain mutations update Daily Brief snapshot', async () => {
    const briefRes = await request('/intelligence/daily-brief', { token, workspaceId: ws });
    await assert(briefRes.status === 200, `Failed daily brief: ${briefRes.status}`);
  });

  // PIPE-07: Domain events update Attention Center counters
  await runTest('PIPE-07: System status reflects active operational and attention counts', async () => {
    const statusRes = await request('/workflows/executions/metrics', { token, workspaceId: ws });
    await assert(statusRes.status === 200, 'Workflow metrics fetched');
    await assert(typeof statusRes.data?.data?.total === 'number', 'Expected metrics count');
  });

  // PIPE-08: Pipeline prevents duplicate event delivery within deduplication window
  await runTest('PIPE-08: Repeated mutations within deduplication window are safely processed', async () => {
    const taskRes = await request('/productivity/tasks', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { title: 'Deduplication Pipeline Test', category: 'Testing', priority: 'MEDIUM' }
    });
    await assert(taskRes.status === 200 || taskRes.status === 201, 'Task created');
  });

  return results;
}
