import { request, assert, TestResult } from '../utils';

export async function runAutomationLoadTests(token: string): Promise<TestResult[]> {
  const suite = 'Automation Engine Load & Scalability E2E';
  const results: TestResult[] = [];

  let workflowId = '';

  // AUTOLOAD-01: Create workflow definition for load testing
  {
    const start = Date.now();
    try {
      const res = await request('/workflows', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Automation Load Test Workflow',
          isActive: true,
          trigger: { type: 'MANUAL', enabled: true },
          actions: [
            {
              id: 'load_step_1',
              stepIndex: 0,
              domain: 'Notification',
              actionId: 'create_notification',
              parameters: { title: 'Load Notification', description: 'Triggered during automation load testing' }
            }
          ]
        }
      });
      assert(res.status === 201, `Expected 201 Created, got ${res.status}`);
      workflowId = res.data?.data?._id;
      assert(!!workflowId, 'Expected workflowId in response');
      results.push({ suite, name: 'AUTOLOAD-01: Workflow definition registered for multi-step load testing', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOLOAD-01: Workflow definition registered for multi-step load testing', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOLOAD-02: Rapid batch of 20 concurrent workflow executions
  {
    const start = Date.now();
    try {
      const executions = Array.from({ length: 20 }, (_, i) => i);
      const responses = await Promise.all(
        executions.map(() =>
          request(`/workflows/${workflowId}/execute`, {
            method: 'POST',
            token,
            headers: { 'x-test-suite': 'true' }
          })
        )
      );
      const successful = responses.filter(r => r.status === 202);
      assert(successful.length === 20, `Expected 20 successful execution triggers, got ${successful.length}`);
      results.push({ suite, name: 'AUTOLOAD-02: Rapid burst of 20 concurrent workflow executions dispatches without queue lockup', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOLOAD-02: Rapid burst of 20 concurrent workflow executions dispatches without queue lockup', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOLOAD-03: Idempotent execution rejection of duplicate key during rapid execution
  {
    const start = Date.now();
    try {
      const idempotencyKey = `idem_load_${Date.now()}`;
      const [res1, res2] = await Promise.all([
        request(`/workflows/${workflowId}/execute`, {
          method: 'POST',
          token,
          headers: { 'x-test-suite': 'true' },
          body: { idempotencyKey }
        }),
        request(`/workflows/${workflowId}/execute`, {
          method: 'POST',
          token,
          headers: { 'x-test-suite': 'true' },
          body: { idempotencyKey }
        })
      ]);
      assert(res1.status === 202, `Expected first execution status 202, got ${res1.status}`);
      assert(res2.status === 202, `Expected second duplicate response 202 with existing execution, got ${res2.status}`);
      const id1 = res1.data?.data?.executionId;
      const id2 = res2.data?.data?.executionId;
      assert(id1 === id2, `Expected identical executionId under duplicate idempotency key, got ${id1} vs ${id2}`);
      results.push({ suite, name: 'AUTOLOAD-03: Concurrent duplicate executions return idempotent execution record without side-effects', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOLOAD-03: Concurrent duplicate executions return idempotent execution record without side-effects', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOLOAD-04: Workflow execution history query responds with bounded execution list
  {
    const start = Date.now();
    try {
      const res = await request('/workflows/executions?limit=10', { token, headers: { 'x-test-suite': 'true' } });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      const list = res.data?.data || [];
      assert(Array.isArray(list), 'Expected executions array');
      assert(list.length <= 10, `Expected <= 10 executions, got ${list.length}`);
      results.push({ suite, name: 'AUTOLOAD-04: Workflow execution history queries retrieve bounded results', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOLOAD-04: Workflow execution history queries retrieve bounded results', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOLOAD-05: Confirmation gate pauses execution without server deadlock
  {
    const start = Date.now();
    try {
      const gateWf = await request('/workflows', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Gate Load Workflow',
          isActive: true,
          trigger: { type: 'MANUAL', enabled: true },
          actions: [
            {
              id: 'gate_step_1',
              stepIndex: 0,
              domain: 'Notification',
              actionId: 'create_notification',
              requiresConfirmation: true,
              confirmationMessage: 'Approve notification trigger',
              parameters: { title: 'Needs Approval' }
            }
          ]
        }
      });
      const gateWfId = gateWf.data?.data?._id;
      const execRes = await request(`/workflows/${gateWfId}/execute`, { method: 'POST', token, headers: { 'x-test-suite': 'true' } });
      assert(execRes.status === 202, `Expected 202 Accepted, got ${execRes.status}`);
      assert(execRes.data?.data?.status === 'WAITING_CONFIRMATION', `Expected WAITING_CONFIRMATION, got ${execRes.data?.data?.status}`);
      results.push({ suite, name: 'AUTOLOAD-05: Confirmation gate halts workflow execution safely without blocking thread', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOLOAD-05: Confirmation gate halts workflow execution safely without blocking thread', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOLOAD-06: Paused operational state rejects batch triggers immediately
  {
    const start = Date.now();
    try {
      // Pause automation
      await request('/workflows/operational-status', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: { globalState: 'PAUSED', clearOverrides: true }
      });

      const execRes = await request(`/workflows/${workflowId}/execute`, {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' }
      });
      assert(execRes.status === 202, `Expected 202 response, got ${execRes.status}`);
      assert(execRes.data?.data?.status === 'FAILED', `Expected FAILED status when PAUSED, got ${execRes.data?.data?.status}`);

      // Restore to ENABLED
      await request('/workflows/operational-status', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: { globalState: 'ENABLED', clearOverrides: true }
      });
      results.push({ suite, name: 'AUTOLOAD-06: Operational controls reject execution triggers during paused state', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      // Restore on error
      await request('/workflows/operational-status', { method: 'POST', token, headers: { 'x-test-suite': 'true' }, body: { globalState: 'ENABLED', clearOverrides: true } }).catch(() => {});
      results.push({ suite, name: 'AUTOLOAD-06: Operational controls reject execution triggers during paused state', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
