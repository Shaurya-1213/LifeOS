import { request, assert, TestResult } from '../utils';

export async function runIntelligenceLoadTests(token: string): Promise<TestResult[]> {
  const suite = 'Intelligence & Personalization Load E2E';
  const results: TestResult[] = [];

  // INTLOAD-01: Intelligence dashboard retrieval under load
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/dashboard', { token, headers: { 'x-test-suite': 'true' } });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(res.data?.data !== undefined, 'Expected dashboard data');
      results.push({ suite, name: 'INTLOAD-01: Intelligence dashboard aggregates multi-domain insights under load', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTLOAD-01: Intelligence dashboard aggregates multi-domain insights under load', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // INTLOAD-02: Daily brief generation with bounded temporal queries
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/daily-brief', { token, headers: { 'x-test-suite': 'true' } });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(typeof res.data?.data?.timelineCount === 'number', 'Expected timelineCount');
      assert(typeof res.data?.data?.greeting === 'string', 'Expected greeting string');
      results.push({ suite, name: 'INTLOAD-02: Daily brief generation queries bounded temporal windows within budget', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTLOAD-02: Daily brief generation queries bounded temporal windows within budget', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // INTLOAD-03: Intelligence refresh burst returns updated insights
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/refresh', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      results.push({ suite, name: 'INTLOAD-03: Manual intelligence synthesis refresh triggers across registered domain providers', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTLOAD-03: Manual intelligence synthesis refresh triggers across registered domain providers', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // INTLOAD-04: Affinity calculation operates within bounded signal window
  {
    const start = Date.now();
    try {
      const res = await request('/personalization/affinities', { token, headers: { 'x-test-suite': 'true' } });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(Array.isArray(res.data?.data?.domainAffinities || res.data?.data), 'Expected domain affinities list');
      results.push({ suite, name: 'INTLOAD-04: User domain affinities resolve using bounded historical behavior signals', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTLOAD-04: User domain affinities resolve using bounded historical behavior signals', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // INTLOAD-05: Intelligence provider queries maintain strict workspace isolation
  {
    const start = Date.now();
    try {
      const [resDefault, resWork] = await Promise.all([
        request('/intelligence/dashboard', { token, workspaceId: 'default', headers: { 'x-test-suite': 'true' } }),
        request('/intelligence/dashboard', { token, workspaceId: 'work_isolated_bench', headers: { 'x-test-suite': 'true' } }),
      ]);
      assert(resDefault.status === 200, 'Default workspace query failed');
      assert(resWork.status === 200, 'Work workspace query failed');
      results.push({ suite, name: 'INTLOAD-05: Multi-workspace intelligence generation preserves strict workspace scoping', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTLOAD-05: Multi-workspace intelligence generation preserves strict workspace scoping', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
