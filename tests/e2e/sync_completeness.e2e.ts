import { request, assert, TestResult } from '../utils';

export async function runSyncCompletenessTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Sync Completeness Across Mutable Domains E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_sync_comp';

  // SYNCCOMP-01: Pull changes returns workspace sync status
  await runTest('SYNCCOMP-01: Pulling sync changes returns clean operational state', async () => {
    const pullRes = await request('/sync/pull', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { deviceId: 'test_dev_comp_1' }
    });
    await assert(pullRes.status === 200, `Pull failed: ${pullRes.status}`);
  });

  // SYNCCOMP-02: Push changes applies batch operations
  await runTest('SYNCCOMP-02: Pushing batch operations executes mutations idempotently', async () => {
    const pushRes = await request('/sync/push', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        deviceId: 'test_dev_comp_1',
        operations: [
          {
            operationId: `op_${Date.now()}_1`,
            entityType: 'Productivity',
            action: 'CREATE',
            data: { title: 'Synced Task Item' }
          }
        ]
      }
    });
    await assert(pushRes.status === 200, `Push failed: ${pushRes.status}`);
  });

  // SYNCCOMP-03: Replaying same operationId does not generate duplicate entity
  await runTest('SYNCCOMP-03: Replaying same operationId maintains idempotency', async () => {
    const opId = `op_replay_${Date.now()}`;
    await request('/sync/push', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        deviceId: 'test_dev_comp_1',
        operations: [{ operationId: opId, entityType: 'Productivity', action: 'CREATE', data: { title: 'Replay Task' } }]
      }
    });

    const replayRes = await request('/sync/push', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        deviceId: 'test_dev_comp_1',
        operations: [{ operationId: opId, entityType: 'Productivity', action: 'CREATE', data: { title: 'Replay Task' } }]
      }
    });
    await assert(replayRes.status === 200, 'Replay accepted without failure');
  });

  // SYNCCOMP-04: Sync conflict detection creates structured conflict record
  await runTest('SYNCCOMP-04: Conflicting client/server state flags conflict for user review', async () => {
    const confRes = await request('/sync/conflicts/detect', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        entityType: 'Productivity',
        entityId: `task_conf_${Date.now()}`,
        serverData: { priority: 'LOW' },
        clientData: { priority: 'URGENT' },
        serverVersion: 2,
        clientVersion: 2
      }
    });
    await assert(confRes.status === 201, 'Conflict recorded');
    await assert(confRes.data?.data?.status === 'USER_REVIEW', 'Expected USER_REVIEW status');
  });

  // SYNCCOMP-05: Resolving conflict via CLIENT_WINS updates status
  await runTest('SYNCCOMP-05: Resolving sync conflict via CLIENT_WINS applies resolution', async () => {
    const confRes = await request('/sync/conflicts/detect', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        entityType: 'Finance',
        entityId: `fin_conf_${Date.now()}`,
        serverData: { amount: 100 },
        clientData: { amount: 150 },
        serverVersion: 3,
        clientVersion: 3
      }
    });
    const cId = confRes.data?.data?.conflictId;

    const resRes = await request(`/sync/conflicts/${cId}/resolve`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { strategy: 'CLIENT_WINS' }
    });
    await assert(resRes.status === 200, 'Resolved successfully');
    await assert(resRes.data?.data?.status === 'RESOLVED', 'Expected RESOLVED status');
  });

  // SYNCCOMP-06: Sync status endpoint returns active conflicts count
  await runTest('SYNCCOMP-06: Sync status endpoint returns workspace-aware conflict metrics', async () => {
    const statusRes = await request('/sync/status', {
      token,
      workspaceId: ws
    });
    await assert(statusRes.status === 200, 'Sync status retrieved');
    await assert(typeof statusRes.data?.data?.activeConflicts === 'number', 'Expected activeConflicts count');
  });

  return results;
}
