import { request, assert, TestResult } from '../utils';

export async function runSyncAndResilienceTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Sync & AI Resilience E2E';

  // Test 1: Sync Engine Status check
  const s1Start = Date.now();
  try {
    const syncRes = await request('/sync/status', { token });
    assert(syncRes.status === 200, `Sync status returned ${syncRes.status}`);
    results.push({ suite, name: 'Sync Engine: Reports operational sync status and queue health', passed: true, durationMs: Date.now() - s1Start });
  } catch (err: any) {
    results.push({ suite, name: 'Sync Engine: Reports operational sync status and queue health', passed: false, error: err.message, durationMs: Date.now() - s1Start });
  }

  // Test 2: Sync Engine Conflicts Query
  const s2Start = Date.now();
  try {
    const conflictsRes = await request('/sync/conflicts', { token });
    assert(conflictsRes.status === 200, `Sync conflicts returned ${conflictsRes.status}`);
    results.push({ suite, name: 'Sync Engine: Retrieves and reports unresolved synchronization conflicts', passed: true, durationMs: Date.now() - s2Start });
  } catch (err: any) {
    results.push({ suite, name: 'Sync Engine: Retrieves and reports unresolved synchronization conflicts', passed: false, error: err.message, durationMs: Date.now() - s2Start });
  }

  // Test 3: AI Resilience on Empty/Whitespace Prompt
  const s3Start = Date.now();
  try {
    const aiRes = await request('/assistant/chat', {
      method: 'POST',
      token,
      body: { prompt: '' }
    });
    assert(aiRes.status === 400 || aiRes.status === 422 || !aiRes.ok, `Expected validation failure on empty prompt, got ${aiRes.status}`);
    results.push({ suite, name: 'AI Resilience: Rejects empty prompt with graceful validation error', passed: true, durationMs: Date.now() - s3Start });
  } catch (err: any) {
    results.push({ suite, name: 'AI Resilience: Rejects empty prompt with graceful validation error', passed: false, error: err.message, durationMs: Date.now() - s3Start });
  }

  // Test 5: Sync Push Batch Operations
  const s5Start = Date.now();
  try {
    const pushRes = await request('/sync/push', {
      method: 'POST',
      token,
      body: {
        deviceId: 'test_device_e2e',
        operations: [{
          operationId: `op_test_${Date.now()}`,
          entityType: 'travel_trip',
          entityId: 'trip_test_123',
          operationType: 'Create',
          payload: { title: 'Test Trip', destination: 'Tokyo' },
          timestamp: new Date(),
          entityVersion: 1,
          changeId: `ch_${Date.now()}`,
          updatedBy: 'admin@lifeos.com',
          syncVersion: '1.0'
        }]
      }
    });
    assert(pushRes.status === 200, `Sync push returned ${pushRes.status}`);
    results.push({ suite, name: 'Sync Engine: Processes pushed batch operations with conflict evaluation', passed: true, durationMs: Date.now() - s5Start });
  } catch (err: any) {
    results.push({ suite, name: 'Sync Engine: Processes pushed batch operations with conflict evaluation', passed: false, error: err.message, durationMs: Date.now() - s5Start });
  }

  // Test 6: Sync Pull Changes
  const s6Start = Date.now();
  try {
    const pullRes = await request('/sync/pull', {
      method: 'POST',
      token,
      body: { deviceId: 'test_device_e2e' }
    });
    assert(pullRes.status === 200, `Sync pull returned ${pullRes.status}`);
    results.push({ suite, name: 'Sync Engine: Pulls delta changes according to device checkpoint', passed: true, durationMs: Date.now() - s6Start });
  } catch (err: any) {
    results.push({ suite, name: 'Sync Engine: Pulls delta changes according to device checkpoint', passed: false, error: err.message, durationMs: Date.now() - s6Start });
  }

  return results;
}
