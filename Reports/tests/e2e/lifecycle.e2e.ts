import { request, assert, TestResult } from '../utils';

export async function runLifecycleTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Data Lifecycle & Soft-Delete E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const wsA = 'ws_lifecycle_alpha';
  const wsB = 'ws_lifecycle_beta';

  let tripId = '';

  // 1. Create a trip for lifecycle testing
  await runTest('LIFE-01: Create trip entity for lifecycle testing', async () => {
    const res = await request('/travel/trip', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        title: 'Lifecycle Patagonia Trek',
        description: 'Testing archive and restore lifecycle',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 5).toISOString(),
        status: 'Planning',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Failed creating trip: ${res.status}`);
    tripId = res.data?.data?._id;
    await assert(!!tripId, 'Expected trip to have _id');
  });

  // 2. Archive entity
  await runTest('LIFE-02: Archive entity via POST /lifecycle/archive/:entityType/:id', async () => {
    const res = await request(`/lifecycle/archive/Trip/${tripId}`, {
      method: 'POST',
      token,
      workspaceId: wsA,
    });
    await assert(res.status === 200, `Failed archiving trip: ${res.status}`);
    await assert(res.data?.data?.isArchived === true, 'Expected isArchived to be true');
  });

  // 3. Archived entity invisible in active domain list
  await runTest('LIFE-03: Archived entity excluded from default active list queries', async () => {
    const res = await request('/travel/trip', {
      token,
      workspaceId: wsA,
    });
    await assert(res.status === 200, `Failed querying trips: ${res.status}`);
    const trips = res.data?.data || [];
    const found = trips.find((t: any) => t._id === tripId);
    await assert(!found, 'Archived trip must not appear in active trips list');
  });

  // 4. Archived entity appears in /lifecycle/archived
  await runTest('LIFE-04: Archived entity appears in /lifecycle/archived list', async () => {
    const res = await request('/lifecycle/archived', {
      token,
      workspaceId: wsA,
    });
    await assert(res.status === 200, `Failed querying archived items: ${res.status}`);
    const items = res.data?.data || [];
    const found = items.find((i: any) => i._id === tripId);
    await assert(!!found, 'Expected archived trip in /lifecycle/archived list');
  });

  // 5. Cross-workspace archive / restore rejection
  await runTest('LIFE-05: Cross-workspace restore attempt is rejected with 403', async () => {
    const res = await request(`/lifecycle/restore/Trip/${tripId}`, {
      method: 'POST',
      token,
      workspaceId: wsB,
    });
    await assert(res.status === 403, `Expected 403 on cross-workspace restore, got ${res.status}`);
  });

  // 6. Restore archived entity
  await runTest('LIFE-06: Restore archived entity via POST /lifecycle/restore/:entityType/:id', async () => {
    const res = await request(`/lifecycle/restore/Trip/${tripId}`, {
      method: 'POST',
      token,
      workspaceId: wsA,
    });
    await assert(res.status === 200, `Failed restoring trip: ${res.status}`);

    // Verify it is back in active list
    const checkRes = await request('/travel/trip', {
      token,
      workspaceId: wsA,
    });
    const trips = checkRes.data?.data || [];
    const found = trips.find((t: any) => t._id === tripId);
    await assert(!!found, 'Restored trip must be back in active trips list');
  });

  // 7. Soft delete moves entity to /lifecycle/recently-deleted
  await runTest('LIFE-07: Soft-deleted entity appears in /lifecycle/recently-deleted', async () => {
    const delRes = await request(`/travel/trip/${tripId}`, {
      method: 'DELETE',
      token,
      workspaceId: wsA,
    });
    await assert(delRes.status === 200, `Failed deleting trip: ${delRes.status}`);

    const trashRes = await request('/lifecycle/recently-deleted', {
      token,
      workspaceId: wsA,
    });
    await assert(trashRes.status === 200, `Failed querying recently deleted: ${trashRes.status}`);
    const items = trashRes.data?.data || [];
    const found = items.find((i: any) => i._id === tripId);
    await assert(!!found, 'Expected soft-deleted trip in recently deleted list');
  });

  // 8. Restore from recently deleted
  await runTest('LIFE-08: Restore soft-deleted entity from recently deleted list', async () => {
    const res = await request(`/lifecycle/restore/Trip/${tripId}`, {
      method: 'POST',
      token,
      workspaceId: wsA,
    });
    await assert(res.status === 200, `Failed restoring deleted trip: ${res.status}`);
  });

  // 9. Permanent deletion
  await runTest('LIFE-09: Permanent deletion purges entity completely', async () => {
    const res = await request(`/lifecycle/permanent/Trip/${tripId}`, {
      method: 'DELETE',
      token,
      workspaceId: wsA,
    });
    await assert(res.status === 200, `Failed permanently deleting trip: ${res.status}`);

    // Verify it cannot be retrieved even via direct ID query
    const checkRes = await request(`/travel/trip/${tripId}`, {
      token,
      workspaceId: wsA,
    });
    await assert(checkRes.status === 404, `Expected 404 for purged trip, got ${checkRes.status}`);
  });

  return results;
}
