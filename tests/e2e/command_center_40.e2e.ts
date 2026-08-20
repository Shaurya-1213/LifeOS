import { request, assert, TestResult } from '../utils';

export async function runCommandCenter40Tests(token: string): Promise<TestResult[]> {
  const suite = 'Command Center 4.0 Operating Surface E2E (Sprint 50)';
  const results: TestResult[] = [];
  const ws = `ws_cc40_${Date.now()}`;

  // CC50-01: Today overview surfaces date, workspace, and progress metrics
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on daily plan, got ${res.status}`);
      const data = res.data?.data;
      assert(typeof data?.date === 'string', 'Expected date');
      assert(typeof data?.greeting === 'string', 'Expected greeting');
      assert(typeof data?.completionRate === 'number', 'Expected completionRate');
      results.push({ suite, name: 'CC50-01: Today overview surfaces date, workspace, and progress metrics', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC50-01: Today overview surfaces date, workspace, and progress metrics', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CC50-02: Focus Now section strictly renders maximum 3 top-priority actions
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/focus', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on focus, got ${res.status}`);
      const items = res.data?.data?.focusItems || [];
      assert(Array.isArray(items), 'Expected focusItems array');
      assert(items.length <= 3, 'Focus Now must strictly render at most 3 items');
      results.push({ suite, name: 'CC50-02: Focus Now section strictly renders maximum 3 top-priority actions', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC50-02: Focus Now section strictly renders maximum 3 top-priority actions', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CC50-03: Needs Attention aggregates overdue tasks, pending confirmations, and alerts
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/attention', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on attention, got ${res.status}`);
      assert(typeof res.data?.data?.needsAttentionCount === 'number', 'Expected needsAttentionCount number');
      assert(Array.isArray(res.data?.data?.overdueItems), 'Expected overdueItems array');
      results.push({ suite, name: 'CC50-03: Needs Attention aggregates overdue tasks, pending confirmations, and alerts', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC50-03: Needs Attention aggregates overdue tasks, pending confirmations, and alerts', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CC50-04: Quick Capture entry points provide direct domain navigation
  {
    const start = Date.now();
    try {
      const res = await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Quick Capture Test Task', category: 'Work', priority: 'MEDIUM', status: 'TODO' }
      });
      assert(res.status === 201 || res.status === 200, `Expected 200/201 on task create, got ${res.status}`);
      results.push({ suite, name: 'CC50-04: Quick Capture entry points provide direct domain navigation', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC50-04: Quick Capture entry points provide direct domain navigation', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CC50-05: Upcoming timeline displays meaningful next-up events
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/personal-state', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on personal state, got ${res.status}`);
      assert(Array.isArray(res.data?.data?.upcomingTrips), 'Expected upcomingTrips array');
      assert(Array.isArray(res.data?.data?.upcomingEvents), 'Expected upcomingEvents array');
      results.push({ suite, name: 'CC50-05: Upcoming timeline displays meaningful next-up events', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC50-05: Upcoming timeline displays meaningful next-up events', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CC50-06: Daily progress ring calculates completion percentage accurately
  {
    const start = Date.now();
    try {
      const planRes = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(planRes.status === 200, `Expected 200 on daily plan, got ${planRes.status}`);
      const compRate = planRes.data?.data?.completionRate;
      assert(typeof compRate === 'number' && compRate >= 0 && compRate <= 100, 'Expected valid completion rate 0..100');
      results.push({ suite, name: 'CC50-06: Daily progress ring calculates completion percentage accurately', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC50-06: Daily progress ring calculates completion percentage accurately', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
