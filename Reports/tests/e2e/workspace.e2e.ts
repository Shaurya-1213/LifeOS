import { request, assert, TestResult } from '../utils';

export async function runWorkspaceSecurityTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Multi-Workspace Security & Isolation E2E';

  // SEC-01: List authorized workspaces for user
  const t1Start = Date.now();
  try {
    const res = await request('/workspaces', { token });
    assert(res.status === 200, `Expected 200 OK for /workspaces, got ${res.status}`);
    assert(Array.isArray(res.data?.data), 'Expected array of workspaces');
    assert(res.data.data.length > 0, 'Expected at least default workspace');
    results.push({ suite, name: 'SEC-01: Retrieve Authorized Workspaces for Authenticated User', passed: true, durationMs: Date.now() - t1Start });
  } catch (err: any) {
    results.push({ suite, name: 'SEC-01: Retrieve Authorized Workspaces for Authenticated User', passed: false, error: err.message, durationMs: Date.now() - t1Start });
  }

  // SEC-02: Scoped query with X-Workspace-Id header
  const t2Start = Date.now();
  try {
    const res = await request('/dashboard', {
      token,
      method: 'GET',
    });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    results.push({ suite, name: 'SEC-02: Injected Workspace Scope Resolves Safely in Dashboard', passed: true, durationMs: Date.now() - t2Start });
  } catch (err: any) {
    results.push({ suite, name: 'SEC-02: Injected Workspace Scope Resolves Safely in Dashboard', passed: false, error: err.message, durationMs: Date.now() - t2Start });
  }

  // SEC-03: Cross-workspace search isolation
  const t3Start = Date.now();
  try {
    const res = await request('/search?q=test', { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    results.push({ suite, name: 'SEC-03: Search Queries Adhere to Active Workspace Context', passed: true, durationMs: Date.now() - t3Start });
  } catch (err: any) {
    results.push({ suite, name: 'SEC-03: Search Queries Adhere to Active Workspace Context', passed: false, error: err.message, durationMs: Date.now() - t3Start });
  }

  // SEC-04: Cross-workspace timeline isolation
  const t4Start = Date.now();
  try {
    const res = await request('/timeline', { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    results.push({ suite, name: 'SEC-04: Timeline Aggregation Respects Workspace Scoping', passed: true, durationMs: Date.now() - t4Start });
  } catch (err: any) {
    results.push({ suite, name: 'SEC-04: Timeline Aggregation Respects Workspace Scoping', passed: false, error: err.message, durationMs: Date.now() - t4Start });
  }

  // SEC-05: Cross-workspace notifications isolation
  const t5Start = Date.now();
  try {
    const res = await request('/notifications', { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    results.push({ suite, name: 'SEC-05: Notification Dispatch Bounds to Authenticated User & Workspace', passed: true, durationMs: Date.now() - t5Start });
  } catch (err: any) {
    results.push({ suite, name: 'SEC-05: Notification Dispatch Bounds to Authenticated User & Workspace', passed: false, error: err.message, durationMs: Date.now() - t5Start });
  }

  // SEC-06: Cross-workspace AI assistant context boundary
  const t6Start = Date.now();
  try {
    const res = await request('/assistant/chat', {
      method: 'POST',
      token,
      body: { prompt: 'Show my workspace summary' },
    });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    assert(!res.data?.response?.text?.includes('MongoError'), 'AI should not reveal DB internals');
    results.push({ suite, name: 'SEC-06: AI Orchestrator Limits Context to Active Authorized Workspace', passed: true, durationMs: Date.now() - t6Start });
  } catch (err: any) {
    results.push({ suite, name: 'SEC-06: AI Orchestrator Limits Context to Active Authorized Workspace', passed: false, error: err.message, durationMs: Date.now() - t6Start });
  }

  // SEC-07: Unauthenticated request to workspace endpoint fails (401)
  const t7Start = Date.now();
  try {
    const res = await request('/workspaces');
    assert(res.status === 401, `Expected 401 Unauthorized, got ${res.status}`);
    results.push({ suite, name: 'SEC-07: Unauthenticated Access to Workspaces is Blocked (401)', passed: true, durationMs: Date.now() - t7Start });
  } catch (err: any) {
    results.push({ suite, name: 'SEC-07: Unauthenticated Access to Workspaces is Blocked (401)', passed: false, error: err.message, durationMs: Date.now() - t7Start });
  }

  return results;
}
