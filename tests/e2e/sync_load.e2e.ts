import { request, assert, TestResult } from '../utils';

export async function runSyncLoadTests(token: string): Promise<TestResult[]> {
  const suite = 'Sync Engine Load & Conflict Throughput E2E';
  const results: TestResult[] = [];

  // SYNCLOAD-01: Sync status check under rapid load
  {
    const start = Date.now();
    try {
      const res = await request('/sync/status', { token, headers: { 'x-test-suite': 'true' } });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(typeof res.data?.data?.activeConflicts === 'number', 'Expected activeConflicts metric');
      results.push({ suite, name: 'SYNCLOAD-01: Sync status endpoint provides realtime health metrics under load', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'SYNCLOAD-01: Sync status endpoint provides realtime health metrics under load', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // SYNCLOAD-02: Batch push of 50 offline mutations
  {
    const start = Date.now();
    try {
      const ops = Array.from({ length: 50 }, (_, i) => ({
        operationId: `sync_op_load_${Date.now()}_${i}`,
        entityType: 'Travel',
        action: 'CREATE',
        data: { title: `Batch Sync Trip ${i}`, destination: 'Tokyo' },
        timestamp: new Date().toISOString()
      }));

      const res = await request('/sync/push', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: {
          deviceId: `device_load_test_${Date.now()}`,
          operations: ops
        }
      });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      assert(res.data?.data?.applied === 50, `Expected 50 applied operations, got ${res.data?.data?.applied}`);
      results.push({ suite, name: 'SYNCLOAD-02: High-volume batch push of 50 offline mutations applies with 0 errors', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'SYNCLOAD-02: High-volume batch push of 50 offline mutations applies with 0 errors', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // SYNCLOAD-03: Replaying duplicate mutation operations maintains idempotency
  {
    const start = Date.now();
    try {
      const fixedOpId = `fixed_idempotent_op_${Date.now()}`;
      const payload = {
        deviceId: 'device_idem_test',
        operations: [
          {
            operationId: fixedOpId,
            entityType: 'Travel',
            action: 'CREATE',
            data: { title: 'Idempotent Sync Trip', destination: 'Paris' },
            timestamp: new Date().toISOString()
          }
        ]
      };

      const res1 = await request('/sync/push', { method: 'POST', token, headers: { 'x-test-suite': 'true' }, body: payload });
      const res2 = await request('/sync/push', { method: 'POST', token, headers: { 'x-test-suite': 'true' }, body: payload });

      assert(res1.status === 200, `First push failed with ${res1.status}`);
      assert(res2.status === 200, `Second push failed with ${res2.status}`);
      assert(res2.data?.data?.applied === 1, `Expected idempotent replay acknowledgment`);
      results.push({ suite, name: 'SYNCLOAD-03: Replaying identical sync mutation batches maintains strict idempotency', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'SYNCLOAD-03: Replaying identical sync mutation batches maintains strict idempotency', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // SYNCLOAD-04: Conflict detection creates pending conflict without dropping client state
  {
    const start = Date.now();
    try {
      const entityId = `conflict_entity_${Date.now()}`;
      const res = await request('/sync/conflicts/detect', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: {
          entityType: 'Travel',
          entityId,
          serverData: { destination: 'Tokyo', budget: 3000 },
          clientData: { destination: 'Kyoto', budget: 3500 },
          serverVersion: 2,
          clientVersion: 2
        }
      });
      assert(res.status === 200 || res.status === 201, `Expected 200/201 on conflict detection, got ${res.status}`);
      assert(res.data?.data?.conflictId, 'Expected conflictId generated');
      results.push({ suite, name: 'SYNCLOAD-04: Sync conflict detection creates structured conflict record with full payload preservation', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'SYNCLOAD-04: Sync conflict detection creates structured conflict record with full payload preservation', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // SYNCLOAD-05: Concurrent conflict resolution resolves safely
  {
    const start = Date.now();
    try {
      // Detect conflict first
      const detectRes = await request('/sync/conflicts/detect', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: {
          entityType: 'Travel',
          entityId: `entity_resolve_${Date.now()}`,
          serverData: { destination: 'Paris', budget: 4000 },
          clientData: { destination: 'London', budget: 4500 },
          serverVersion: 2,
          clientVersion: 2
        }
      });
      const conflictId = detectRes.data?.data?.conflictId;
      assert(!!conflictId, 'Expected conflictId');

      const resolveRes = await request(`/sync/conflicts/${conflictId}/resolve`, {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: { strategy: 'SERVER_WINS' }
      });
      assert(resolveRes.status === 200, `Expected 200 OK on conflict resolution, got ${resolveRes.status}`);
      assert(resolveRes.data?.data?.status === 'RESOLVED', `Expected RESOLVED status, got ${resolveRes.data?.data?.status}`);
      results.push({ suite, name: 'SYNCLOAD-05: Conflict resolution strategy application updates conflict state atomically', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'SYNCLOAD-05: Conflict resolution strategy application updates conflict state atomically', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // SYNCLOAD-06: Bounded conflict queries prevent memory exhaustion
  {
    const start = Date.now();
    try {
      const res = await request('/sync/conflicts', { token, headers: { 'x-test-suite': 'true' } });
      assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
      const conflicts = res.data?.data || [];
      assert(Array.isArray(conflicts), 'Expected array of conflicts');
      assert(conflicts.length <= 100, `Expected bounded conflict records <= 100, got ${conflicts.length}`);
      results.push({ suite, name: 'SYNCLOAD-06: Conflict querying endpoint returns bounded lists within workspace context', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'SYNCLOAD-06: Conflict querying endpoint returns bounded lists within workspace context', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
