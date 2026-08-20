import { request, assert, TestResult } from '../utils';
import { QueryProfiler } from '../../backend/src/core/database/QueryProfiler';
import { IndexAuditor } from '../../backend/src/core/database/IndexAuditor';

export async function runDatabasePerformanceTests(token: string): Promise<TestResult[]> {
  const suite = 'Database Performance & Query Profiling E2E';
  const results: TestResult[] = [];

  // DBPERF-01: QueryProfiler records query execution metrics
  {
    const start = Date.now();
    try {
      const profiler = QueryProfiler.getInstance();
      profiler.record({
        collection: 'activities',
        operation: 'find',
        durationMs: 14.5,
        docsReturned: 20,
        filter: { workspaceId: 'default' }
      });
      const summary = profiler.getSummaryMetrics();
      assert(summary.totalQueries > 0, 'Expected recorded query history in QueryProfiler');
      assert(typeof summary.avgDurationMs === 'number', 'Expected average duration metric');
      results.push({ suite, name: 'DBPERF-01: QueryProfiler records query execution metrics and aggregates summary', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DBPERF-01: QueryProfiler records query execution metrics and aggregates summary', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DBPERF-02: QueryProfiler redacts sensitive parameters from filter logs
  {
    const start = Date.now();
    try {
      const profiler = QueryProfiler.getInstance();
      const entry = profiler.record({
        collection: 'users',
        operation: 'findOne',
        durationMs: 8.2,
        docsReturned: 1,
        filter: {
          email: 'admin@lifeos.com',
          password: 'supersecretpassword123',
          apiKey: 'sec_key_xyz987',
          jwtToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.doNotLeak'
        }
      });
      assert(entry.filter?.password === '[REDACTED]', `Expected password to be redacted, got: ${entry.filter?.password}`);
      assert(entry.filter?.apiKey === '[REDACTED]', `Expected apiKey to be redacted, got: ${entry.filter?.apiKey}`);
      results.push({ suite, name: 'DBPERF-02: QueryProfiler sanitizes passwords, tokens, and secrets from logs', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DBPERF-02: QueryProfiler sanitizes passwords, tokens, and secrets from logs', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DBPERF-03: IndexAuditor confirms healthy indexes across audited collections
  {
    const start = Date.now();
    try {
      const audit = await IndexAuditor.audit();
      assert(audit.totalModelsAudited > 0, 'Expected audited models');
      assert(audit.modelsWithIssues === 0, `Expected 0 model index issues, got ${audit.modelsWithIssues}`);
      results.push({ suite, name: 'DBPERF-03: IndexAuditor confirms complete index coverage and zero index errors', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DBPERF-03: IndexAuditor confirms complete index coverage and zero index errors', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DBPERF-04: BaseController enforces bounded limit <= 100 on large requests
  {
    const start = Date.now();
    try {
      // Request with excessive limit (e.g. limit=10000)
      const res = await request('/travel/trip?limit=10000', { token, headers: { 'x-test-suite': 'true' } });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      const data = res.data?.data || [];
      assert(Array.isArray(data), 'Expected array response');
      assert(data.length <= 100, `Expected bounded result length <= 100, got ${data.length}`);
      results.push({ suite, name: 'DBPERF-04: Domain list endpoints enforce server-side limit bounds (<= 100)', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DBPERF-04: Domain list endpoints enforce server-side limit bounds (<= 100)', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DBPERF-05: Activity feed enforces bounded result size under large query limits
  {
    const start = Date.now();
    try {
      const res = await request('/activity?limit=5000', { token, headers: { 'x-test-suite': 'true' } });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      const data = res.data?.data || [];
      assert(Array.isArray(data), 'Expected array response');
      assert(data.length <= 100, `Expected activity feed <= 100 items, got ${data.length}`);
      results.push({ suite, name: 'DBPERF-05: Activity feed query strictly bounds maximum returned documents', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DBPERF-05: Activity feed query strictly bounds maximum returned documents', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DBPERF-06: Notifications listing respects pagination skip and limit parameters
  {
    const start = Date.now();
    try {
      const res = await request('/notifications?limit=5&skip=0', { token, headers: { 'x-test-suite': 'true' } });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      const data = res.data?.data || [];
      assert(Array.isArray(data), 'Expected array response');
      assert(data.length <= 5, `Expected <= 5 notifications, got ${data.length}`);
      results.push({ suite, name: 'DBPERF-06: Notifications endpoint supports bounded pagination with skip and limit', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DBPERF-06: Notifications endpoint supports bounded pagination with skip and limit', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
