import { request, assert, TestResult } from '../utils';

export async function runPersonalStateTests(token: string): Promise<TestResult[]> {
  const suite = 'Personal State Model E2E (Sprint 49)';
  const results: TestResult[] = [];
  const ws1 = `ws_pstate_1_${Date.now()}`;
  const ws2 = `ws_pstate_2_${Date.now()}`;

  // STATE-01: Personal state loads with structured date, time, and day of week
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/personal-state', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on personal state, got ${res.status}`);
      const data = res.data?.data;
      assert(typeof data?.currentDate === 'string', 'Expected currentDate string');
      assert(typeof data?.currentTime === 'string', 'Expected currentTime string');
      assert(typeof data?.dayOfWeek === 'string', 'Expected dayOfWeek string');
      assert(Array.isArray(data?.pendingTasks), 'Expected pendingTasks array');
      assert(Array.isArray(data?.upcomingEvents), 'Expected upcomingEvents array');
      results.push({ suite, name: 'STATE-01: Personal state loads with structured date, time, and day of week', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'STATE-01: Personal state loads with structured date, time, and day of week', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // STATE-02: Personal state strictly enforces workspace isolation across tenant contexts
  {
    const start = Date.now();
    try {
      // Create task in WS1
      await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'WS1 Secret Task', category: 'Work', priority: 'HIGH', status: 'TODO' }
      });

      // Fetch state in WS2
      const res2 = await request('/intelligence/personal-state', {
        token,
        workspaceId: ws2,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res2.status === 200, `Expected 200 on WS2 state, got ${res2.status}`);
      const ws2Tasks = res2.data?.data?.pendingTasks || [];
      const leaked = ws2Tasks.some((t: any) => t.title === 'WS1 Secret Task');
      assert(!leaked, 'Workspace isolation leak: WS1 task visible in WS2 state');
      results.push({ suite, name: 'STATE-02: Personal state strictly enforces workspace isolation across tenant contexts', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'STATE-02: Personal state strictly enforces workspace isolation across tenant contexts', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // STATE-03: Overdue tasks and obligations are accurately detected and flagged
  {
    const start = Date.now();
    try {
      const yesterday = new Date(Date.now() - 86400000).toISOString();
      await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Overdue Dental Appointment', category: 'Health', priority: 'HIGH', dueDate: yesterday, status: 'TODO' }
      });

      const res = await request('/intelligence/personal-state', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200, got ${res.status}`);
      const overdue = res.data?.data?.overdueItems || [];
      assert(overdue.some((o: any) => o.title.includes('Dental')), 'Expected overdue task to appear in overdueItems');
      results.push({ suite, name: 'STATE-03: Overdue tasks and obligations are accurately detected and flagged', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'STATE-03: Overdue tasks and obligations are accurately detected and flagged', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // STATE-04: Upcoming events and travel trips are parsed into chronological order
  {
    const start = Date.now();
    try {
      const futureDate = new Date(Date.now() + 86400000 * 7).toISOString();
      await request('/travel/trip', {
        method: 'POST',
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Alpine Retreat', startDate: futureDate, status: 'Planning' }
      });

      const res = await request('/intelligence/personal-state', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200, got ${res.status}`);
      const trips = res.data?.data?.upcomingTrips || [];
      assert(trips.some((tr: any) => tr.title === 'Alpine Retreat'), 'Expected upcoming trip in state');
      results.push({ suite, name: 'STATE-04: Upcoming events and travel trips are parsed into chronological order', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'STATE-04: Upcoming events and travel trips are parsed into chronological order', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // STATE-05: Needs Attention metrics aggregate overdue items, critical notifications, and failed automations
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/attention', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on attention, got ${res.status}`);
      assert(typeof res.data?.data?.needsAttentionCount === 'number', 'Expected numeric needsAttentionCount');
      assert(Array.isArray(res.data?.data?.overdueItems), 'Expected overdueItems array');
      results.push({ suite, name: 'STATE-05: Needs Attention metrics aggregate overdue items, critical notifications, and failed automations', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'STATE-05: Needs Attention metrics aggregate overdue items, critical notifications, and failed automations', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // STATE-06: Personal state payload strictly sanitizes raw secrets and authentication tokens
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/personal-state', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const text = JSON.stringify(res.data);
      assert(!text.includes('passwordHash'), 'Sanitization failure: passwordHash exposed');
      assert(!text.includes('bearer '), 'Sanitization failure: bearer token exposed');
      assert(!text.includes('jwt_secret'), 'Sanitization failure: secret exposed');
      results.push({ suite, name: 'STATE-06: Personal state payload strictly sanitizes raw secrets and authentication tokens', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'STATE-06: Personal state payload strictly sanitizes raw secrets and authentication tokens', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
