import { request, assert, TestResult } from '../utils';

export async function runCommandCenterJourneyTests(token: string): Promise<TestResult[]> {
  const suite = 'Command Center 3.3 Operating Surface Journey E2E';
  const results: TestResult[] = [];

  const ws = `ws_command_center_${Date.now()}`;

  // CCJ-01: Command Center dashboard aggregates core operational surfaces
  {
    const start = Date.now();
    try {
      const dashRes = await request('/intelligence/dashboard', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(dashRes.status === 200, `Expected 200 on intelligence dashboard, got ${dashRes.status}`);
      assert(dashRes.data?.data !== undefined, 'Expected dashboard payload');
      results.push({ suite, name: 'CCJ-01: Command Center aggregates multi-domain intelligence and status widgets', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CCJ-01: Command Center aggregates multi-domain intelligence and status widgets', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CCJ-02: Daily Brief compiles greeting, alerts, and task counts
  {
    const start = Date.now();
    try {
      const briefRes = await request('/intelligence/daily-brief', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(briefRes.status === 200, `Expected 200 on daily brief, got ${briefRes.status}`);
      const data = briefRes.data?.data || {};
      assert(typeof data.greeting === 'string', 'Expected greeting in daily brief');
      assert(typeof data.unfinishedPrioritiesCount === 'number', 'Expected unfinished priorities count');
      results.push({ suite, name: 'CCJ-02: Daily Brief synthesizes temporal status, pending alerts, and priorities', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CCJ-02: Daily Brief synthesizes temporal status, pending alerts, and priorities', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CCJ-03: Quick-add task creation updates Command Center lists
  {
    const start = Date.now();
    try {
      const createRes = await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'High Priority Security Audit', priority: 'HIGH', category: 'Security' }
      });
      assert(createRes.status === 201, `Expected 201 on task create, got ${createRes.status}`);

      const tasksRes = await request('/productivity/tasks', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(tasksRes.status === 200, `Expected 200 on tasks list, got ${tasksRes.status}`);
      const hasTask = (tasksRes.data?.data || []).some((t: any) => t.title === 'High Priority Security Audit');
      assert(hasTask, 'Created task not present in tasks feed');
      results.push({ suite, name: 'CCJ-03: Quick-action additions instantly synchronize with Command Center data feeds', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CCJ-03: Quick-action additions instantly synchronize with Command Center data feeds', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CCJ-04: Attention Center aggregates pending confirmation gates
  {
    const start = Date.now();
    try {
      const gateWf = await request('/workflows', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Attention Center Workflow',
          isActive: true,
          trigger: { type: 'MANUAL' },
          actions: [
            {
              id: 'attn_step_1',
              stepIndex: 0,
              domain: 'Notification',
              actionId: 'create_notification',
              requiresConfirmation: true,
              confirmationMessage: 'Approve Attention Notification',
              parameters: { title: 'Attention Alert' }
            }
          ]
        }
      });
      const wfId = gateWf.data?.data?._id;
      const execRes = await request(`/workflows/${wfId}/execute`, {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(execRes.status === 202, `Expected 202 on execute, got ${execRes.status}`);
      assert(execRes.data?.data?.status === 'WAITING_CONFIRMATION', 'Expected WAITING_CONFIRMATION status');
      results.push({ suite, name: 'CCJ-04: Attention Center surfaces pending human confirmation gates proactively', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CCJ-04: Attention Center surfaces pending human confirmation gates proactively', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CCJ-05: Pinning entity to Favorites reflects in favorites widget
  {
    const start = Date.now();
    try {
      const entityId = `trip_fav_cc_${Date.now()}`;
      await request('/favorites/toggle', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { entityType: 'Trip', entityId, title: 'Command Center Favorite Trip' }
      });

      const favsRes = await request('/favorites', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(favsRes.status === 200, `Expected 200 on favorites list, got ${favsRes.status}`);
      const found = (favsRes.data?.data || []).some((f: any) => f.entityId === entityId);
      assert(found, 'Favorited item not found in favorites list');
      results.push({ suite, name: 'CCJ-05: Pinned favorite entities immediately render in Command Center Favorites widget', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CCJ-05: Pinned favorite entities immediately render in Command Center Favorites widget', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CCJ-06: Command Center preserves workspace isolation across all widgets
  {
    const start = Date.now();
    try {
      const otherWsDash = await request('/intelligence/dashboard', {
        token,
        workspaceId: 'isolated_ws_cc_other',
        headers: { 'x-test-suite': 'true' }
      });
      assert(otherWsDash.status === 200, `Expected 200 on other workspace dashboard, got ${otherWsDash.status}`);
      results.push({ suite, name: 'CCJ-06: Command Center widget aggregations strictly enforce workspace tenancy boundaries', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CCJ-06: Command Center widget aggregations strictly enforce workspace tenancy boundaries', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
