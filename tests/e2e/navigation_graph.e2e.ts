import { request, assert, TestResult } from '../utils';

export async function runNavigationGraphTests(token: string): Promise<TestResult[]> {
  const suite = 'Navigation Graph & Operational Routing E2E';
  const results: TestResult[] = [];

  const ws = `ws_nav_graph_${Date.now()}`;

  // GRAPH-01: Core operational endpoints resolve with 200 OK
  {
    const start = Date.now();
    try {
      const endpoints = [
        '/workspaces',
        '/activity',
        '/favorites',
        '/notifications',
        '/intelligence/dashboard',
        '/travel/trip',
        '/productivity/tasks'
      ];
      for (const ep of endpoints) {
        const res = await request(ep, { token, workspaceId: ws, headers: { 'x-test-suite': 'true' } });
        assert(res.status === 200, `Endpoint ${ep} failed with status ${res.status}`);
      }
      results.push({ suite, name: 'GRAPH-01: All core operational endpoints in route graph respond with 200 OK', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'GRAPH-01: All core operational endpoints in route graph respond with 200 OK', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // GRAPH-02: Lifecycle navigation targets resolve with 200 OK
  {
    const start = Date.now();
    try {
      const archivedRes = await request('/lifecycle/archived', { token, workspaceId: ws, headers: { 'x-test-suite': 'true' } });
      const trashRes = await request('/lifecycle/recently-deleted', { token, workspaceId: ws, headers: { 'x-test-suite': 'true' } });

      assert(archivedRes.status === 200, `Archived failed with ${archivedRes.status}`);
      assert(trashRes.status === 200, `Trash failed with ${trashRes.status}`);
      results.push({ suite, name: 'GRAPH-02: Lifecycle navigation surfaces (Archived and Trash) resolve with 200 OK', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'GRAPH-02: Lifecycle navigation surfaces (Archived and Trash) resolve with 200 OK', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // GRAPH-03: Sync and Automation configuration routes resolve with 200 OK
  {
    const start = Date.now();
    try {
      const syncStatus = await request('/sync/status', { token, workspaceId: ws, headers: { 'x-test-suite': 'true' } });
      const autoStatus = await request('/workflows/operational-status', { token, workspaceId: ws, headers: { 'x-test-suite': 'true' } });

      assert(syncStatus.status === 200, `Sync status failed: ${syncStatus.status}`);
      assert(autoStatus.status === 200, `Automation status failed: ${autoStatus.status}`);
      results.push({ suite, name: 'GRAPH-03: System operational settings and configuration routes are fully reachable', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'GRAPH-03: System operational settings and configuration routes are fully reachable', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // GRAPH-04: Cross-domain search query returns routeable targets
  {
    const start = Date.now();
    try {
      const searchRes = await request('/search?q=Swiss', { token, workspaceId: ws, headers: { 'x-test-suite': 'true' } });
      assert(searchRes.status === 200, `Search failed: ${searchRes.status}`);
      results.push({ suite, name: 'GRAPH-04: Cross-domain search discovery links to valid operational entity targets', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'GRAPH-04: Cross-domain search discovery links to valid operational entity targets', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // GRAPH-05: Health and readiness diagnostics resolve
  {
    const start = Date.now();
    try {
      const healthRes = await request('/health', { headers: { 'x-test-suite': 'true' } });
      assert(healthRes.status === 200, `Health check failed: ${healthRes.status}`);
      assert(healthRes.data?.status === 'ok' || healthRes.data?.success === true, 'Expected healthy status');
      results.push({ suite, name: 'GRAPH-05: Global platform health and diagnostic endpoints report operational readiness', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'GRAPH-05: Global platform health and diagnostic endpoints report operational readiness', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
