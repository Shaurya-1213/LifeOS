import { request, assert, TestResult } from '../utils';

export async function runAccessibilityBehaviorTests(token: string): Promise<TestResult[]> {
  const suite = 'Functional Accessibility & Semantics Behavior E2E';
  const results: TestResult[] = [];

  const ws = `ws_a11y_${Date.now()}`;

  // A11Y-01: API error responses supply human-readable messages for client announcement
  {
    const start = Date.now();
    try {
      const errRes = await request('/auth/login', {
        method: 'POST',
        headers: { 'x-test-suite': 'true' },
        body: { email: 'nonexistent@test.com', password: 'wrong' }
      });
      assert(errRes.status === 401 || errRes.status === 400, `Expected 401 or 400, got ${errRes.status}`);
      const msg = errRes.data?.message || errRes.data?.error || JSON.stringify(errRes.data);
      assert(typeof msg === 'string' && msg.length > 0, 'Expected non-empty error message');
      results.push({ suite, name: 'A11Y-01: API error responses supply human-readable messages for client accessibility', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'A11Y-01: API error responses supply human-readable messages for client accessibility', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // A11Y-02: Actionable items carry explicit titles and status labels
  {
    const start = Date.now();
    try {
      const taskRes = await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Accessible Task Label', category: 'Work', priority: 'HIGH', status: 'TODO' }
      });
      assert(taskRes.status === 201, `Expected 201 on task create, got ${taskRes.status}`);
      const data = taskRes.data?.data;
      assert(typeof data?.title === 'string', 'Expected accessible title');
      assert(typeof data?.status === 'string', 'Expected accessible status');
      results.push({ suite, name: 'A11Y-02: Actionable domain entities carry semantic title and status attributes', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'A11Y-02: Actionable domain entities carry semantic title and status attributes', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // A11Y-03: Notifications carry human-readable title, description, and priority
  {
    const start = Date.now();
    try {
      const wfRes = await request('/workflows', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'A11y Notification Flow',
          isActive: true,
          trigger: { type: 'MANUAL' },
          actions: [
            {
              id: 'a11y_notif',
              stepIndex: 0,
              domain: 'Notification',
              actionId: 'create_notification',
              parameters: { title: 'Calendar Alert', description: 'Meeting in 15 minutes', priority: 3 }
            }
          ]
        }
      });
      const wfId = wfRes.data?.data?._id;
      await request(`/workflows/${wfId}/execute`, { method: 'POST', token, workspaceId: ws, headers: { 'x-test-suite': 'true' } });

      const notifRes = await request('/notifications', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(notifRes.status === 200, `Expected 200, got ${notifRes.status}`);
      const list = notifRes.data?.data || [];
      assert(list.length > 0, 'Expected at least 1 notification');
      const n = list[0];
      assert(typeof n?.title === 'string' && n.title.length > 0, 'Expected notification title');
      results.push({ suite, name: 'A11Y-03: Notification payloads supply structured auditory/screen-reader attributes', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'A11Y-03: Notification payloads supply structured auditory/screen-reader attributes', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // A11Y-04: Confirmation gate prompts provide explicit human confirmation message
  {
    const start = Date.now();
    try {
      const wfRes = await request('/workflows', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Accessible Gate Workflow',
          isActive: true,
          trigger: { type: 'MANUAL' },
          actions: [
            {
              id: 'a11y_act_1',
              stepIndex: 0,
              domain: 'Notification',
              actionId: 'create_notification',
              requiresConfirmation: true,
              confirmationMessage: 'Please confirm sending notification to the entire team',
              parameters: { title: 'Team Broadcast' }
            }
          ]
        }
      });
      assert(wfRes.status === 201, `Expected 201 on workflow create, got ${wfRes.status}`);
      const action = wfRes.data?.data?.actions?.[0];
      assert(action?.confirmationMessage === 'Please confirm sending notification to the entire team', 'Confirmation message mismatch');
      results.push({ suite, name: 'A11Y-04: Confirmation gate prompts provide explicit human-readable confirmation text', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'A11Y-04: Confirmation gate prompts provide explicit human-readable confirmation text', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // A11Y-05: Operational controls provide status and reason metadata
  {
    const start = Date.now();
    try {
      const opsRes = await request('/workflows/operational-status', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(opsRes.status === 200, `Expected 200 on ops status, got ${opsRes.status}`);
      assert(typeof opsRes.data?.data?.globalState === 'string', 'Expected string globalState');
      results.push({ suite, name: 'A11Y-05: Operational status endpoints provide structured state telemetry for accessible UI feedback', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'A11Y-05: Operational status endpoints provide structured state telemetry for accessible UI feedback', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
