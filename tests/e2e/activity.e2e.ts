import { request, assert, TestResult } from '../utils';

export async function runActivityTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Unified Activity History E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const wsA = 'ws_activity_alpha';
  const wsB = 'ws_activity_beta';

  let tripId = '';

  // ACT-01: Activity created automatically upon domain mutation
  await runTest('ACT-01: Activity record created automatically upon entity creation', async () => {
    const tripRes = await request('/travel/trip', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        title: 'Activity Alps Hike',
        description: 'Exploring alpine trails',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 3).toISOString(),
        status: 'Planning',
      },
    });
    await assert(tripRes.status === 201 || tripRes.status === 200, `Failed creating trip: ${tripRes.status}`);
    tripId = tripRes.data?.data?._id;

    // Query activity feed
    const actRes = await request('/activity', {
      token,
      workspaceId: wsA,
    });
    await assert(actRes.status === 200, `Failed getting activity feed: ${actRes.status}`);
    const items = actRes.data?.data || [];
    const found = items.find((a: any) => a.action === 'CREATE' && a.entityId === tripId);
    await assert(!!found, 'Expected automatic activity record for created trip');
  });

  // ACT-02: Activity workspace isolation
  await runTest('ACT-02: Activity feed strictly isolates by active workspace', async () => {
    const actResB = await request('/activity', {
      token,
      workspaceId: wsB,
    });
    await assert(actResB.status === 200, `Failed getting activity feed: ${actResB.status}`);
    const items = actResB.data?.data || [];
    const foundInB = items.find((a: any) => a.entityId === tripId);
    await assert(!foundInB, 'Activity from Workspace A must NOT appear in Workspace B');
  });

  // ACT-03: Activity user authentication enforcement
  await runTest('ACT-03: Unauthenticated access to activity feed returns 401', async () => {
    const res = await request('/activity');
    await assert(res.status === 401, `Expected 401 for unauthenticated activity query, got ${res.status}`);
  });

  // ACT-04: Activity domain and action filtering
  await runTest('ACT-04: Activity feed supports filtering by action and entity type', async () => {
    const filterRes = await request('/activity?action=CREATE&entityType=Trip', {
      token,
      workspaceId: wsA,
    });
    await assert(filterRes.status === 200, `Failed filtering activity: ${filterRes.status}`);
    const items = filterRes.data?.data || [];
    const allMatches = items.every(
      (a: any) => a.action === 'CREATE' && a.entityType.toLowerCase() === 'trip'
    );
    await assert(allMatches, 'All returned activities must match the specified filters');
  });

  // ACT-05: Explicit view activity recording
  await runTest('ACT-05: Explicit view activity recording via POST /activity/view', async () => {
    const viewRes = await request('/activity/view', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        entityType: 'Trip',
        entityId: tripId,
        title: 'Activity Alps Hike',
      },
    });
    await assert(viewRes.status === 201 || viewRes.status === 200, `Failed recording view: ${viewRes.status}`);
    const viewItem = viewRes.data?.data;
    await assert(viewItem?.action === 'VIEW', 'Expected recorded action to be VIEW');
  });

  // ACT-06: Activity metadata contains navigation descriptor
  await runTest('ACT-06: Activity record contains valid navigation metadata for deep links', async () => {
    const actRes = await request('/activity', {
      token,
      workspaceId: wsA,
    });
    const items = actRes.data?.data || [];
    const found = items.find((a: any) => a.entityId === tripId);
    await assert(!!found?.metadata?.navigation?.entityId, 'Expected navigation descriptor in activity metadata');
  });

  // Clean up
  if (tripId) {
    await request(`/travel/trip/${tripId}`, {
      method: 'DELETE',
      token,
      workspaceId: wsA,
    });
  }

  return results;
}
