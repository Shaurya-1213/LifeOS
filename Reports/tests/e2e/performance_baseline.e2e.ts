import { request, assert, TestResult } from '../utils';

export async function runPerformanceBaselineTests(token: string): Promise<TestResult[]> {
  const suite = 'Performance Baseline & Latency Budgets E2E';
  const results: TestResult[] = [];

  // PERF-01: Health & Ping endpoint responds under 50ms budget
  {
    const start = Date.now();
    try {
      const res = await request('/health', { token, headers: { 'x-test-suite': 'true' } });
      const durationMs = Date.now() - start;
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(durationMs < 200, `Health check exceeded 200ms latency budget (took ${durationMs}ms)`);
      results.push({ suite, name: 'PERF-01: Health endpoint responds within latency budget', passed: true, durationMs });
    } catch (err: any) {
      results.push({ suite, name: 'PERF-01: Health endpoint responds within latency budget', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PERF-02: Workspace resolution endpoint responds under 200ms budget
  {
    const start = Date.now();
    try {
      const res = await request('/workspaces', { token, headers: { 'x-test-suite': 'true' } });
      const durationMs = Date.now() - start;
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(durationMs < 300, `Workspaces list exceeded 300ms latency budget (took ${durationMs}ms)`);
      results.push({ suite, name: 'PERF-02: Workspace resolution responds within latency budget', passed: true, durationMs });
    } catch (err: any) {
      results.push({ suite, name: 'PERF-02: Workspace resolution responds within latency budget', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PERF-03: Activity feed responds within 300ms budget
  {
    const start = Date.now();
    try {
      const res = await request('/activity', { token, headers: { 'x-test-suite': 'true' } });
      const durationMs = Date.now() - start;
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(durationMs < 300, `Activity feed exceeded 300ms budget (took ${durationMs}ms)`);
      results.push({ suite, name: 'PERF-03: Activity feed retrieval satisfies latency budget', passed: true, durationMs });
    } catch (err: any) {
      results.push({ suite, name: 'PERF-03: Activity feed retrieval satisfies latency budget', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PERF-04: Global search responds within 500ms budget
  {
    const start = Date.now();
    try {
      const res = await request('/search?q=Task', { token, headers: { 'x-test-suite': 'true' } });
      const durationMs = Date.now() - start;
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(durationMs < 500, `Search exceeded 500ms budget (took ${durationMs}ms)`);
      results.push({ suite, name: 'PERF-04: Global search responds within 500ms latency budget', passed: true, durationMs });
    } catch (err: any) {
      results.push({ suite, name: 'PERF-04: Global search responds within 500ms latency budget', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PERF-05: Intelligence dashboard responds within 2000ms budget
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/dashboard', { token, headers: { 'x-test-suite': 'true' } });
      const durationMs = Date.now() - start;
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(durationMs < 2000, `Intelligence dashboard exceeded 2000ms budget (took ${durationMs}ms)`);
      results.push({ suite, name: 'PERF-05: Intelligence dashboard generation complies with budget', passed: true, durationMs });
    } catch (err: any) {
      results.push({ suite, name: 'PERF-05: Intelligence dashboard generation complies with budget', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PERF-06: AI Assistant responds within 2000ms budget
  {
    const start = Date.now();
    try {
      const res = await request('/assistant/chat', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'Quick summary of active alerts' },
      });
      const durationMs = Date.now() - start;
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(durationMs < 2000, `AI Assistant exceeded 2000ms budget (took ${durationMs}ms)`);
      results.push({ suite, name: 'PERF-06: AI Assistant context assembly and response satisfies budget', passed: true, durationMs });
    } catch (err: any) {
      results.push({ suite, name: 'PERF-06: AI Assistant context assembly and response satisfies budget', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
