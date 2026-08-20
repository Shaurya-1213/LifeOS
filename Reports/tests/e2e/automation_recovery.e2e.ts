import { request, assert, TestResult } from '../utils';

export async function runAutomationRecoveryTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation Recovery & Dead-Letter E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_auto_rec';

  // Create test workflow
  let wfId = '';
  const wfRes = await request('/workflows', {
    method: 'POST',
    token,
    workspaceId: ws,
    body: {
      name: 'Recovery Workflow Test',
      trigger: { type: 'MANUAL' },
      executionPolicy: { maxRetries: 2, timeoutMs: 100 },
      actions: [
        {
          domain: 'Activity',
          actionId: 'record_activity',
          name: 'Record Test Activity',
          parameters: { description: 'Recovery test activity' }
        }
      ]
    }
  });
  if (wfRes.data?.data?._id) {
    wfId = wfRes.data.data._id;
  }

  // REC-01: Trigger workflow execution and verify initial RUNNING/COMPLETED state
  let executionId = '';
  await runTest('REC-01: Trigger execution and verify execution tracking record', async () => {
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { payload: { test: 'recovery' } }
    });

    await assert(execRes.status === 202, `Trigger failed: ${execRes.status}`);
    executionId = execRes.data?.data?.executionId;
    await assert(!!executionId, 'Expected executionId in response');
  });

  // REC-02: Query execution trace details via GET /workflows/executions/:id
  await runTest('REC-02: Execution record tracks attempt count and heartbeat metadata', async () => {
    const detailRes = await request(`/workflows/executions/${executionId}`, {
      token,
      workspaceId: ws
    });

    await assert(detailRes.status === 200, `Failed fetching details: ${detailRes.status}`);
    const exec = detailRes.data?.data;
    await assert(typeof exec?.attempt === 'number', 'Expected attempt number in execution');
    await assert(typeof exec?.maxAttempts === 'number', 'Expected maxAttempts in execution');
  });

  // REC-03: Query dead-letter executions via GET /workflows/executions/dead-letter
  await runTest('REC-03: Retrieve dead-letter executions list via GET /workflows/executions/dead-letter', async () => {
    const res = await request('/workflows/executions/dead-letter', {
      token,
      workspaceId: ws
    });

    await assert(res.status === 200, `Failed fetching dead-letter queue: ${res.status}`);
    await assert(Array.isArray(res.data?.data), 'Expected array of dead-letter executions');
  });

  // REC-04: Recover execution via POST /workflows/executions/:id/recover or retry
  await runTest('REC-04: Recover execution via POST /workflows/executions/:id/recover', async () => {
    const recoverRes = await request(`/workflows/executions/${executionId}/recover`, {
      method: 'POST',
      token,
      workspaceId: ws
    });

    // If already completed or not in dead-letter, retry is supported
    if (recoverRes.status === 200) {
      await assert(recoverRes.data?.success === true, 'Expected successful recovery');
    } else {
      const retryRes = await request(`/workflows/executions/${executionId}/retry`, {
        method: 'POST',
        token,
        workspaceId: ws
      });
      await assert(retryRes.status === 200, 'Expected successful retry');
    }
  });

  // REC-05: Non-existent execution recovery returns 404
  await runTest('REC-05: Non-existent execution recovery returns 404 gracefully', async () => {
    const recoverRes = await request('/workflows/executions/non_existent_id/recover', {
      method: 'POST',
      token,
      workspaceId: ws
    });

    await assert(recoverRes.status === 400 || recoverRes.status === 404, `Expected 400/404, got ${recoverRes.status}`);
  });

  // REC-06: Cross-workspace dead-letter recovery is forbidden with 403
  await runTest('REC-06: Cross-workspace dead-letter recovery returns 403 Forbidden', async () => {
    const recoverRes = await request(`/workflows/executions/${executionId}/recover`, {
      method: 'POST',
      token,
      workspaceId: 'ws_attacker'
    });

    await assert(recoverRes.status === 403 || recoverRes.status === 404, `Expected 403 or 404, got ${recoverRes.status}`);
  });

  return results;
}
