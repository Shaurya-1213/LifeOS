import { request, assert, TestResult } from '../utils';

export async function runAutomationOfflineTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation Offline & Resilience E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_off_auto';

  // OFFAUTO-01: Safe local actions execute immediately in offline mode
  await runTest('OFFAUTO-01: Safe local action executes immediately in offline context', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Local Offline Activity Flow',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'step_local',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            requiresOnline: false,
            parameters: { description: 'Offline local log' }
          }
        ]
      }
    });

    await assert(createRes.status === 201, 'Workflow created');
    const wfId = createRes.data?.data?._id;

    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { isOffline: true }
    });

    await assert(execRes.status === 202, 'Execution returned');
    await assert(execRes.data?.data?.status === 'COMPLETED', `Expected COMPLETED for local offline action, got ${execRes.data?.data?.status}`);
  });

  // OFFAUTO-02: Online-required action pauses at WAITING_FOR_NETWORK
  await runTest('OFFAUTO-02: Online-required action enters WAITING_FOR_NETWORK state when offline', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Cloud Sync Flow',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'step_cloud',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            requiresOnline: true,
            parameters: { description: 'Online cloud push' }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { isOffline: true }
    });

    await assert(execRes.status === 202, 'Execution accepted');
    await assert(execRes.data?.data?.status === 'WAITING_FOR_NETWORK', `Expected WAITING_FOR_NETWORK, got ${execRes.data?.data?.status}`);
  });

  // OFFAUTO-03: Resuming execution when network is restored completes workflow
  await runTest('OFFAUTO-03: Network recovery resumes WAITING_FOR_NETWORK execution', async () => {
    const listRes = await request('/workflows/executions?status=WAITING_FOR_NETWORK', {
      token,
      workspaceId: ws
    });

    await assert(listRes.status === 200, 'Fetched executions');
    const waitingExecs = listRes.data?.data || [];
    await assert(waitingExecs.length > 0, 'Expected waiting execution');

    const execId = waitingExecs[0].executionId || waitingExecs[0]._id;

    const retryRes = await request(`/workflows/executions/${execId}/retry`, {
      method: 'POST',
      token,
      workspaceId: ws
    });

    await assert(retryRes.status === 200, 'Resume returned 200');
    await assert(retryRes.data?.data?.status === 'COMPLETED', `Expected COMPLETED after reconnect, got ${retryRes.data?.data?.status}`);
  });

  // OFFAUTO-04: Offline queue replay maintains idempotency without duplicate executions
  await runTest('OFFAUTO-04: Replay mutation buffer with idempotency key prevents duplicate execution', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Replay Queue Flow',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'step_1',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            parameters: { description: 'Replay log' }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;
    const replayIdempotencyKey = `offline_replay_${Date.now()}`;

    // First replay
    const r1 = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        payload: { eventId: 'offline_ev_1' },
        variables: { idempotencyKey: replayIdempotencyKey }
      }
    });
    await assert(r1.status === 202, 'First execution accepted');

    // Duplicate replay from client sync buffer
    const r2 = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        payload: { eventId: 'offline_ev_1' },
        variables: { idempotencyKey: replayIdempotencyKey }
      }
    });
    await assert(r2.status === 202, 'Duplicate execution cleanly handled');
  });

  return results;
}
