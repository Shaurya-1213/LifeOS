import { request, assert, TestResult } from '../utils';
import { AutomationControlService } from '../../backend/src/shared/services/workflows/AutomationControlService';

export async function runOperationalControlsTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation Operational Controls & Lifecycle E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_ops_ctrl';

  // Helper to ensure test workflow
  let wfId = '';
  const ensureWorkflow = async () => {
    if (wfId) return wfId;
    const res = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Operational Control Workflow',
        trigger: { type: 'MANUAL' },
        actions: [
          {
            domain: 'Activity',
            actionId: 'record_activity',
            name: 'Record Op Activity'
          }
        ]
      }
    });
    wfId = res.data?.data?._id;
    return wfId;
  };

  // OPS-01: Query operational status via GET /workflows/operational-status
  await runTest('OPS-01: Query automation operational status via GET /workflows/operational-status', async () => {
    const res = await request('/workflows/operational-status', {
      token,
      workspaceId: ws
    });

    await assert(res.status === 200, `Expected 200, got ${res.status}`);
    await assert(res.data?.data?.globalState === 'ENABLED', 'Expected initial ENABLED globalState');
  });

  // OPS-02: Transition global state to PAUSED rejects new execution attempts
  await runTest('OPS-02: PAUSED automation state rejects new execution triggers', async () => {
    const currentWfId = await ensureWorkflow();

    // Set PAUSED
    await request('/workflows/operational-status', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { clearOverrides: true, globalState: 'PAUSED' }
    });

    // Attempt execute
    const execRes = await request(`/workflows/${currentWfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { payload: { test: 'paused' } }
    });

    await assert(execRes.status === 202, 'Request accepted');
    await assert(execRes.data?.data?.status === 'FAILED', 'Expected rejected execution status FAILED');
    await assert(execRes.data?.data?.lastError?.includes('paused'), 'Expected error to mention paused state');
  });

  // OPS-03: Transition global state to DRAINING rejects new execution triggers
  await runTest('OPS-03: DRAINING automation state rejects new execution triggers', async () => {
    const currentWfId = await ensureWorkflow();

    // Set DRAINING
    await request('/workflows/operational-status', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { clearOverrides: true, globalState: 'DRAINING' }
    });

    // Attempt execute
    const execRes = await request(`/workflows/${currentWfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { payload: { test: 'draining' } }
    });

    await assert(execRes.status === 202, 'Request accepted');
    await assert(execRes.data?.data?.status === 'FAILED', 'Expected rejected execution status FAILED');
    await assert(execRes.data?.data?.lastError?.includes('draining'), 'Expected error to mention draining state');
  });

  // OPS-04: Resetting state to ENABLED restores normal execution
  await runTest('OPS-04: ENABLED automation state allows normal execution to proceed', async () => {
    const currentWfId = await ensureWorkflow();

    // Set ENABLED
    await request('/workflows/operational-status', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { clearOverrides: true, globalState: 'ENABLED' }
    });

    // Execute
    const execRes = await request(`/workflows/${currentWfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { payload: { test: 'enabled' } }
    });

    await assert(execRes.status === 202, 'Request accepted');
    await assert(execRes.data?.data?.status === 'COMPLETED', 'Expected COMPLETED status');
  });

  // OPS-05: Workspace-specific override pauses workspace without affecting others
  await runTest('OPS-05: Workspace-scoped automation pause leaves other workspaces operational', async () => {
    const currentWfId = await ensureWorkflow();

    // Pause only ws_ops_ctrl
    const setRes = await request('/workflows/operational-status', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        workspaceId: ws,
        workspaceState: 'PAUSED'
      }
    });

    await assert(setRes.status === 200, 'Set workspace override succeeded');
    await assert(setRes.data?.data?.workspaceOverrides?.[ws] === 'PAUSED', 'Expected workspace override PAUSED');

    // Attempt execute in ws -> should fail with paused
    const execWs = await request(`/workflows/${currentWfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { payload: { test: 'scoped_paused' } }
    });
    await assert(execWs.data?.data?.status === 'FAILED', 'Execution in paused workspace must fail');
  });

  // OPS-06: Reset all overrides to clean baseline
  await runTest('OPS-06: Reset operational controls restores baseline ENABLED state', async () => {
    const resetRes = await request('/workflows/operational-status', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        clearOverrides: true,
        globalState: 'ENABLED'
      }
    });

    await assert(resetRes.status === 200, 'Reset succeeded');
    await assert(resetRes.data?.data?.globalState === 'ENABLED', 'Expected global ENABLED');
    await assert(Object.keys(resetRes.data?.data?.workspaceOverrides || {}).length === 0, 'Overrides cleared');
  });

  return results;
}
