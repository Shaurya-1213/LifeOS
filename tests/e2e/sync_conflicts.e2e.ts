import { request, assert, TestResult } from '../utils';

export async function runSyncConflictsTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Sync Conflict Management & Resolution E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_conflict_test';

  // CONFLICT-01: Detect sync conflict when server and client data diverge
  let conflictId = '';
  await runTest('CONFLICT-01: Detect sync conflict between divergent server and client states', async () => {
    const detectRes = await request('/sync/conflicts/detect', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        entityType: 'Travel',
        entityId: `trip_conf_${Date.now()}`,
        serverData: { destination: 'Tokyo', budget: 3000 },
        clientData: { destination: 'Kyoto', budget: 3500 },
        serverVersion: 2,
        clientVersion: 2
      }
    });

    await assert(detectRes.status === 201, `Expected 201, got ${detectRes.status}`);
    conflictId = detectRes.data?.data?.conflictId;
    await assert(!!conflictId, 'Expected conflictId in response');
    await assert(detectRes.data?.data?.status === 'USER_REVIEW', 'Expected USER_REVIEW status');
    await assert(detectRes.data?.data?.diffSummary?.length > 0, 'Expected diffSummary entries');
  });

  // CONFLICT-02: Query pending conflicts via GET /sync/conflicts/pending
  await runTest('CONFLICT-02: Retrieve pending conflicts list via GET /sync/conflicts/pending', async () => {
    const listRes = await request('/sync/conflicts/pending', {
      token,
      workspaceId: ws
    });

    await assert(listRes.status === 200, `Expected 200, got ${listRes.status}`);
    const items = listRes.data?.data || [];
    const match = items.find((c: any) => c.conflictId === conflictId);
    await assert(!!match, 'Expected created conflict in pending list');
  });

  // CONFLICT-03: Resolve conflict via SERVER_WINS strategy
  await runTest('CONFLICT-03: Resolve conflict via SERVER_WINS strategy', async () => {
    const resolveRes = await request(`/sync/conflicts/${conflictId}/resolve`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        strategy: 'SERVER_WINS'
      }
    });

    await assert(resolveRes.status === 200, `Expected 200, got ${resolveRes.status}`);
    await assert(resolveRes.data?.data?.status === 'RESOLVED', 'Expected RESOLVED status');
    await assert(resolveRes.data?.data?.resolutionStrategy === 'SERVER_WINS', 'Expected SERVER_WINS strategy');
  });

  // CONFLICT-04: Discard an obsolete conflict
  await runTest('CONFLICT-04: Discard an obsolete conflict via POST /sync/conflicts/:id/discard', async () => {
    // Create new conflict to discard
    const newConfRes = await request('/sync/conflicts/detect', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        entityType: 'Personal',
        entityId: `contact_conf_${Date.now()}`,
        serverData: { name: 'Alice' },
        clientData: { name: 'Alicia' },
        serverVersion: 3,
        clientVersion: 3
      }
    });

    const cId = newConfRes.data?.data?.conflictId;
    const discardRes = await request(`/sync/conflicts/${cId}/discard`, {
      method: 'POST',
      token,
      workspaceId: ws
    });

    await assert(discardRes.status === 200, `Expected 200, got ${discardRes.status}`);
    await assert(discardRes.data?.data?.status === 'DISCARDED', 'Expected DISCARDED status');
  });

  // CONFLICT-05: Conflicts are strictly isolated by workspace context
  await runTest('CONFLICT-05: Sync conflicts in Workspace A are invisible in Workspace B', async () => {
    const listResB = await request('/sync/conflicts/pending', {
      token,
      workspaceId: 'ws_other_foreign'
    });

    await assert(listResB.status === 200, 'Queried other workspace');
    const leak = (listResB.data?.data || []).find((c: any) => c.workspaceId === ws);
    await assert(!leak, 'Forbidden: Conflict from Workspace A leaked into Workspace B');
  });

  // CONFLICT-06: Resolving non-existent conflict returns 400/404 error
  await runTest('CONFLICT-06: Resolving non-existent conflict returns graceful error', async () => {
    const res = await request('/sync/conflicts/conf_invalid_id/resolve', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { strategy: 'CLIENT_WINS' }
    });

    await assert(res.status === 400 || res.status === 404, `Expected 400 or 404, got ${res.status}`);
  });

  return results;
}
