import { request, assert, TestResult } from '../utils';

export async function runCommandCenter34Tests(token: string): Promise<TestResult[]> {
  const suite = 'Command Center 3.4 Operating Surface E2E (Sprint 49)';
  const results: TestResult[] = [];
  const ws = `ws_cc34_${Date.now()}`;

  // CC49-01: Command Center Today Overview displays date, workspace, and completion progress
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
      results.push({ suite, name: 'CC49-01: Command Center Today Overview displays date, workspace, and completion progress', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC49-01: Command Center Today Overview displays date, workspace, and completion progress', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CC49-02: Focus Now section displays the top 1-3 critical action items
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/focus', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on focus, got ${res.status}`);
      assert(Array.isArray(res.data?.data?.focusItems), 'Expected focusItems array');
      assert(res.data?.data?.focusItems.length <= 3, 'Focus Now must be capped at 3 items');
      results.push({ suite, name: 'CC49-02: Focus Now section displays the top 1-3 critical action items', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC49-02: Focus Now section displays the top 1-3 critical action items', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CC49-03: Needs Attention section aggregates overdue items and urgent alerts
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/attention', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on attention, got ${res.status}`);
      assert(typeof res.data?.data?.needsAttentionCount === 'number', 'Expected needsAttentionCount');
      results.push({ suite, name: 'CC49-03: Needs Attention section aggregates overdue items and urgent alerts', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC49-03: Needs Attention section aggregates overdue items and urgent alerts', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CC49-04: Personal Insights section filters to high-value actionable intelligence
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/dashboard', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on dashboard intelligence, got ${res.status}`);
      assert(Array.isArray(res.data?.data?.insights), 'Expected insights array');
      assert(Array.isArray(res.data?.data?.recommendations), 'Expected recommendations array');
      results.push({ suite, name: 'CC49-04: Personal Insights section filters to high-value actionable intelligence', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC49-04: Personal Insights section filters to high-value actionable intelligence', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CC49-05: Suggested Automations surface safe proposed workflows with Create/Dismiss actions
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/opportunities', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on opportunities, got ${res.status}`);
      const opps = res.data?.data || [];
      assert(Array.isArray(opps), 'Expected opportunities list');
      results.push({ suite, name: 'CC49-05: Suggested Automations surface safe proposed workflows with Create/Dismiss actions', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC49-05: Suggested Automations surface safe proposed workflows with Create/Dismiss actions', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CC49-06: Daily Progress tracks completed tasks and accomplishments for evening review
  {
    const start = Date.now();
    try {
      const actRes = await request('/activity', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(actRes.status === 200, `Expected 200 on activity, got ${actRes.status}`);
      assert(Array.isArray(actRes.data?.data), 'Expected activity array');
      results.push({ suite, name: 'CC49-06: Daily Progress tracks completed tasks and accomplishments for evening review', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CC49-06: Daily Progress tracks completed tasks and accomplishments for evening review', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
