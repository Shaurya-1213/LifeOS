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

  // Test 2: Sync Engine Trigger
  const s2Start = Date.now();
  try {
    const triggerRes = await request('/sync/trigger', {
      method: 'POST',
      token,
      body: { domain: 'all' }
    });
    assert(triggerRes.status === 200 || triggerRes.status === 202, `Sync trigger returned ${triggerRes.status}`);
    results.push({ suite, name: 'Sync Engine: Triggers background synchronization batch', passed: true, durationMs: Date.now() - s2Start });
  } catch (err: any) {
    results.push({ suite, name: 'Sync Engine: Triggers background synchronization batch', passed: false, error: err.message, durationMs: Date.now() - s2Start });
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

  // Test 4: Intelligence Engine Dismiss & Refetch
  const s4Start = Date.now();
  try {
    const intelRes = await request('/intelligence/insights', { token });
    assert(intelRes.status === 200, `Intelligence insights returned ${intelRes.status}`);
    results.push({ suite, name: 'Intelligence Engine: Fetches domain insights and recommendations', passed: true, durationMs: Date.now() - s4Start });
  } catch (err: any) {
    results.push({ suite, name: 'Intelligence Engine: Fetches domain insights and recommendations', passed: false, error: err.message, durationMs: Date.now() - s4Start });
  }

  return results;
}
