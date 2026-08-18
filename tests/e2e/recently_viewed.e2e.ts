import { request, assert, TestResult } from '../utils';

export async function runRecentlyViewedTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Recently Viewed & Interaction History E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_recently_viewed_test';

  // RV-01: Record entity view
  await runTest('RV-01: Record entity interaction view via API', async () => {
    const res = await request('/activity/view', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        entityType: 'Trip',
        entityId: '600000000000000000000101',
        title: 'Santorini Sunset Expedition',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Failed recording view: ${res.status}`);
    await assert(res.data?.data?.action === 'VIEW', 'Expected action to be VIEW');
  });

  // RV-02: View activity appears in activity feed filtered by VIEW action
  await runTest('RV-02: Query view history filtered by action=VIEW', async () => {
    const res = await request('/activity?action=VIEW', {
      token,
      workspaceId: ws,
    });
    await assert(res.status === 200, `Failed fetching view history: ${res.status}`);
    const items = res.data?.data || [];
    const found = items.find((i: any) => i.entityId === '600000000000000000000101');
    await assert(!!found, 'Expected viewed entity in view activity history');
  });

  // RV-03: View activity strictly isolated by workspace
  await runTest('RV-03: View history isolated by workspace context', async () => {
    const res = await request('/activity?action=VIEW', {
      token,
      workspaceId: 'ws_other_rv',
    });
    await assert(res.status === 200, `Failed fetching other workspace view history: ${res.status}`);
    const items = res.data?.data || [];
    const found = items.find((i: any) => i.entityId === '600000000000000000000101');
    await assert(!found, 'View history must not leak into other workspaces');
  });

  // RV-04: View recording requires authentication
  await runTest('RV-04: Unauthenticated view recording returns 401', async () => {
    const res = await request('/activity/view', {
      method: 'POST',
      body: {
        entityType: 'Trip',
        entityId: '600000000000000000000101',
      },
    });
    await assert(res.status === 401, `Expected 401 for unauthenticated view recording, got ${res.status}`);
  });

  return results;
}
