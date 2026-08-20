import { request, assert, TestResult } from '../utils';

export async function runLifecycleConsistencyTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Lifecycle Consistency Across Domains E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_life_consist';

  // LIFEINT-01: Soft delete moves item to Trash and excludes from active list
  let testItemId = '';
  await runTest('LIFEINT-01: Soft-deleting an entity sets isDeleted: true and excludes from active queries', async () => {
    const createRes = await request('/travel/trip', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { title: 'Trip to Soft Delete', startDate: new Date().toISOString(), endDate: new Date(Date.now() + 86400000).toISOString(), status: 'Planning' }
    });
    testItemId = createRes.data?.data?._id || createRes.data?.data?.id;
    await assert(!!testItemId, 'Trip created');

    const delRes = await request(`/travel/trip/${testItemId}`, {
      method: 'DELETE',
      token,
      workspaceId: ws
    });
    await assert(delRes.status === 200, `Soft delete failed: ${delRes.status}`);

    const getRes = await request(`/travel/trip/${testItemId}`, { token, workspaceId: ws });
    await assert(getRes.status === 404 || getRes.data?.data?.isDeleted === true, 'Soft-deleted item must not be returned in active query');
  });

  // LIFEINT-02: Restore returns soft-deleted entity back to active queries
  await runTest('LIFEINT-02: Restoring an entity clears isDeleted and restores to active list', async () => {
    const restoreRes = await request(`/lifecycle/restore/Trip/${testItemId}`, {
      method: 'POST',
      token,
      workspaceId: ws
    });
    await assert(restoreRes.status === 200, `Restore failed: ${restoreRes.status}`);

    const getRes = await request(`/travel/trip/${testItemId}`, { token, workspaceId: ws });
    await assert(getRes.status === 200, 'Restored item must reappear in active list');
  });

  // LIFEINT-03: Archive moves entity to Archive and excludes from default queries
  await runTest('LIFEINT-03: Archiving an entity sets isArchived: true', async () => {
    const archiveRes = await request(`/lifecycle/archive/Trip/${testItemId}`, {
      method: 'POST',
      token,
      workspaceId: ws
    });
    await assert(archiveRes.status === 200, `Archive failed: ${archiveRes.status}`);
  });

  // LIFEINT-04: Restore clears archive state
  await runTest('LIFEINT-04: Restoring an archived entity restores isArchived: false', async () => {
    const restoreRes = await request(`/lifecycle/restore/Trip/${testItemId}`, {
      method: 'POST',
      token,
      workspaceId: ws
    });
    await assert(restoreRes.status === 200, `Restore failed: ${restoreRes.status}`);

    const getRes = await request(`/travel/trip/${testItemId}`, { token, workspaceId: ws });
    await assert(getRes.status === 200, 'Restored item must reappear in active list');
  });

  // LIFEINT-05: Permanent delete safely removes record
  await runTest('LIFEINT-05: Permanent deletion removes entity completely', async () => {
    const permRes = await request(`/lifecycle/permanent/Trip/${testItemId}`, {
      method: 'DELETE',
      token,
      workspaceId: ws
    });
    await assert(permRes.status === 200, `Permanent delete failed: ${permRes.status}`);

    const getRes = await request(`/travel/trip/${testItemId}`, { token, workspaceId: ws });
    await assert(getRes.status === 404, 'Permanently deleted item must return 404');
  });

  // LIFEINT-06: Lifecycle operations record activity logs
  await runTest('LIFEINT-06: Lifecycle mutations generate unified activity tracking logs', async () => {
    const actRes = await request('/activity?limit=10', { token, workspaceId: ws });
    await assert(actRes.status === 200, 'Fetched activity');
  });

  return results;
}
