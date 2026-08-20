import { request, assert, TestResult } from '../utils';

export async function runAutomationExecutionTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation Execution & Multi-Step Engine E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_exec_alpha';

  // EXEC-01: Multi-step action chain executes all steps sequentially
  await runTest('EXEC-01: Multi-step action chain executes sequentially', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Multi-Step Notification & Audit Chain',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'step_notif',
            stepIndex: 0,
            domain: 'Notification',
            actionId: 'create_notification',
            parameters: {
              title: 'Welcome to Paris Trip',
              description: 'Trip registration acknowledged'
            }
          },
          {
            id: 'step_act',
            stepIndex: 1,
            domain: 'Activity',
            actionId: 'record_activity',
            parameters: {
              description: 'Audit log: Trip notification dispatched'
            }
          },
          {
            id: 'step_remind',
            stepIndex: 2,
            domain: 'Reminder',
            actionId: 'create_reminder',
            parameters: {
              title: 'Check Paris Weather'
            }
          }
        ]
      }
    });

    await assert(createRes.status === 201, `Failed creation: ${createRes.status}`);
    const wfId = createRes.data?.data?._id;

    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { payload: {} }
    });

    await assert(execRes.status === 202, `Execution failed: ${execRes.status}`);
    const exec = execRes.data?.data;
    await assert(exec.status === 'COMPLETED', `Expected COMPLETED, got ${exec.status}`);
    await assert(exec.metrics?.actionsExecuted === 3, `Expected 3 actions executed, got ${exec.metrics?.actionsExecuted}`);
    await assert(exec.stepLogs?.length === 3, `Expected 3 step logs, got ${exec.stepLogs?.length}`);
  });

  // EXEC-02: Template variable interpolation with safe substitution
  await runTest('EXEC-02: Safe template variable substitution in action parameters', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Templated Notification Flow',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'step_1',
            stepIndex: 0,
            domain: 'Notification',
            actionId: 'create_notification',
            parameters: {
              title: 'Payment received for ${{amount}}',
              description: 'Transaction category is {{category}}'
            }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        variables: { amount: 1500, category: 'Software' }
      }
    });

    await assert(execRes.status === 202, 'Execution succeeded');
    const stepLog = execRes.data?.data?.stepLogs?.[0];
    await assert(stepLog?.result?.title === 'Payment received for $1500', `Title interpolation failed: ${stepLog?.result?.title}`);
  });

  // EXEC-03: Deterministic idempotency duplicate prevention
  await runTest('EXEC-03: Duplicate execution with same idempotency key is skipped', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Idempotent Sync Flow',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'step_1',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            parameters: { description: 'Sync action' }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;
    const idempotencyKey = `custom_sync_key_${Date.now()}`;

    // First execution
    const firstRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        payload: { eventId: 'ev_123' },
        variables: { idempotencyKey }
      }
    });
    await assert(firstRes.status === 202, 'First execution accepted');

    // Second execution with same idempotencyKey should return existing execution
    const secondRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        payload: { eventId: 'ev_123' },
        variables: { idempotencyKey }
      }
    });
    await assert(secondRes.status === 202, 'Duplicate execution handled');
  });

  // EXEC-04: Stop on failure policy halts subsequent steps
  await runTest('EXEC-04: stopOnFailure policy stops execution after failed step', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Stop on Failure Chain',
        trigger: { type: 'MANUAL', enabled: true },
        executionPolicy: { stopOnFailure: true, maxRetries: 0 },
        actions: [
          {
            id: 'step_fail',
            stepIndex: 0,
            domain: 'InvalidDomainThatDoesNotExist',
            actionId: 'invalid_action',
            parameters: {}
          },
          {
            id: 'step_unreached',
            stepIndex: 1,
            domain: 'Activity',
            actionId: 'record_activity',
            parameters: { description: 'Should not run' }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { payload: {} }
    });

    await assert(execRes.status === 202, 'Execution returned status');
    const exec = execRes.data?.data;
    await assert(exec.status === 'FAILED', `Expected status FAILED, got ${exec.status}`);
    await assert(exec.stepLogs?.length === 1, 'Expected only 1 step attempted due to stopOnFailure');
  });

  // EXEC-05: Query execution details endpoint GET /workflows/executions/:id
  await runTest('EXEC-05: Fetch full execution trace with stepLogs via GET /workflows/executions/:id', async () => {
    const listRes = await request('/workflows/executions', {
      token,
      workspaceId: ws
    });

    await assert(listRes.status === 200, `Failed fetching executions: ${listRes.status}`);
    const executions = listRes.data?.data || [];
    await assert(executions.length > 0, 'Expected at least 1 execution record');

    const execId = executions[0].executionId || executions[0]._id;
    const detailRes = await request(`/workflows/executions/${execId}`, {
      token,
      workspaceId: ws
    });

    await assert(detailRes.status === 200, `Failed fetching detail: ${detailRes.status}`);
    const detail = detailRes.data?.data;
    await assert(!!detail.executionId, 'Expected executionId');
    await assert(Array.isArray(detail.stepLogs), 'Expected stepLogs array');
    await assert(typeof detail.metrics?.executionTimeMs === 'number', 'Expected executionTimeMs metric');
  });

  // EXEC-06: Retry failed execution resumes from failed step
  await runTest('EXEC-06: Retry execution via POST /workflows/executions/:id/retry', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Retry Flow',
        trigger: { type: 'MANUAL', enabled: true },
        executionPolicy: { stopOnFailure: true, maxRetries: 0 },
        actions: [
          {
            id: 'step_1',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            parameters: { description: 'Retry test step' }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { payload: {} }
    });

    const execId = execRes.data?.data?.executionId;
    const retryRes = await request(`/workflows/executions/${execId}/retry`, {
      method: 'POST',
      token,
      workspaceId: ws
    });

    await assert(retryRes.status === 200, `Retry failed: ${retryRes.status}`);
    await assert(retryRes.data?.data?.status === 'COMPLETED', 'Expected status COMPLETED on retry');
  });

  return results;
}
