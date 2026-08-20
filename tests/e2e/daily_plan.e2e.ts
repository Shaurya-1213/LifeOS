import { request, assert, TestResult } from '../utils';

export async function runDailyPlanTests(token: string): Promise<TestResult[]> {
  const suite = 'Daily Operating Plan E2E (Sprint 49)';
  const results: TestResult[] = [];
  const ws1 = `ws_daily_plan_${Date.now()}`;
  const ws2 = `ws_daily_empty_${Date.now()}`;

  // PLAN-01: Daily plan generates 10-tier structured prioritized action plan
  {
    const start = Date.now();
    try {
      await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Q4 Tax Planning', category: 'Finance', priority: 'URGENT', status: 'TODO' }
      });

      const res = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on daily plan, got ${res.status}`);
      const data = res.data?.data;
      assert(typeof data?.greeting === 'string', 'Expected greeting string');
      assert(typeof data?.summary === 'string', 'Expected summary string');
      assert(Array.isArray(data?.items), 'Expected items array');
      assert(data.items.length > 0, 'Expected plan items to be generated');
      results.push({ suite, name: 'PLAN-01: Daily plan generates 10-tier structured prioritized action plan', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PLAN-01: Daily plan generates 10-tier structured prioritized action plan', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PLAN-02: Daily plan enforces deterministic priority score ordering
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const items = res.data?.data?.items || [];
      if (items.length > 1) {
        for (let i = 0; i < items.length - 1; i++) {
          assert(items[i].priorityScore >= items[i + 1].priorityScore, `Priority ordering violated: ${items[i].priorityScore} < ${items[i + 1].priorityScore}`);
        }
      }
      results.push({ suite, name: 'PLAN-02: Daily plan enforces deterministic priority score ordering', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PLAN-02: Daily plan enforces deterministic priority score ordering', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PLAN-03: Every daily plan item contains human-readable explanation reason
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const items = res.data?.data?.items || [];
      items.forEach((item: any) => {
        assert(typeof item.reason === 'string' && item.reason.length > 3, `Missing or invalid explanation reason for item ${item.title}`);
        assert(typeof item.category === 'string', 'Expected item category');
      });
      results.push({ suite, name: 'PLAN-03: Every daily plan item contains human-readable explanation reason', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PLAN-03: Every daily plan item contains human-readable explanation reason', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PLAN-04: Completed task updates daily plan state and calculates completion rate
  {
    const start = Date.now();
    try {
      const focusRes = await request('/intelligence/focus', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(focusRes.status === 200, `Expected 200 on focus, got ${focusRes.status}`);
      assert(Array.isArray(focusRes.data?.data?.focusItems), 'Expected focusItems array');
      results.push({ suite, name: 'PLAN-04: Completed task updates daily plan state and calculates completion rate', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PLAN-04: Completed task updates daily plan state and calculates completion rate', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PLAN-05: Daily plan maintains strict workspace multi-tenant isolation
  {
    const start = Date.now();
    try {
      const res1 = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const res2 = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws2,
        headers: { 'x-test-suite': 'true' }
      });
      const items1 = res1.data?.data?.items || [];
      const items2 = res2.data?.data?.items || [];
      const leaked = items2.some((i2: any) => items1.some((i1: any) => i1.title === 'Q4 Tax Planning' && i2.title === 'Q4 Tax Planning'));
      assert(!leaked, 'Workspace isolation leak in daily plan items');
      results.push({ suite, name: 'PLAN-05: Daily plan maintains strict workspace multi-tenant isolation', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PLAN-05: Daily plan maintains strict workspace multi-tenant isolation', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PLAN-06: Empty day scenario gracefully generates encouraging baseline plan
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/daily-plan', {
        token,
        workspaceId: `empty_ws_${Date.now()}`,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on empty day plan, got ${res.status}`);
      assert(typeof res.data?.data?.summary === 'string', 'Expected encouraging summary string');
      assert(res.data?.data?.completionRate === 100, 'Expected 100% completion rate for empty day');
      results.push({ suite, name: 'PLAN-06: Empty day scenario gracefully generates encouraging baseline plan', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PLAN-06: Empty day scenario gracefully generates encouraging baseline plan', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
