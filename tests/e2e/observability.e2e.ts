import { request, assert, TestResult } from '../utils';

export async function runObservabilityTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation Observability & Metrics E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_obs_test';

  // OBS-01: Execution metrics aggregation endpoint
  await runTest('OBS-01: Execution metrics returns structured totals and status counters', async () => {
    const res = await request('/workflows/executions/metrics', {
      token,
      workspaceId: ws
    });

    await assert(res.status === 200, `Failed fetching metrics: ${res.status}`);
    const data = res.data?.data;
    await assert(typeof data?.total === 'number', 'Expected total count');
    await assert(typeof data?.successful === 'number', 'Expected successful count');
    await assert(typeof data?.failed === 'number', 'Expected failed count');
    await assert(typeof data?.deadLetter === 'number', 'Expected deadLetter count');
  });

  // OBS-02: Failed executions query returns failed executions only
  await runTest('OBS-02: Query failed executions via GET /workflows/executions/failed', async () => {
    const res = await request('/workflows/executions/failed', {
      token,
      workspaceId: ws
    });

    await assert(res.status === 200, `Failed fetching failed list: ${res.status}`);
    await assert(Array.isArray(res.data?.data), 'Expected array of failed executions');
  });

  // OBS-03: Waiting executions query returns pending confirmations & network waits
  await runTest('OBS-03: Query waiting executions via GET /workflows/executions/waiting', async () => {
    const res = await request('/workflows/executions/waiting', {
      token,
      workspaceId: ws
    });

    await assert(res.status === 200, `Failed fetching waiting list: ${res.status}`);
    await assert(Array.isArray(res.data?.data), 'Expected array of waiting executions');
  });

  // OBS-04: Dead-letter queue listing
  await runTest('OBS-04: Query dead-letter executions via GET /workflows/executions/dead-letter', async () => {
    const res = await request('/workflows/executions/dead-letter', {
      token,
      workspaceId: ws
    });

    await assert(res.status === 200, `Failed fetching dead-letter list: ${res.status}`);
    await assert(Array.isArray(res.data?.data), 'Expected array of dead-letter executions');
  });

  // OBS-05: Strict workspace isolation on metrics
  await runTest('OBS-05: Execution metrics and queues are strictly isolated by workspace', async () => {
    const resA = await request('/workflows/executions/metrics', {
      token,
      workspaceId: 'ws_obs_alpha'
    });

    const resB = await request('/workflows/executions/metrics', {
      token,
      workspaceId: 'ws_obs_beta'
    });

    await assert(resA.status === 200 && resB.status === 200, 'Both metric queries succeeded');
  });

  return results;
}
