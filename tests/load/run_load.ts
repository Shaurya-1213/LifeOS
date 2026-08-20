import { request } from '../utils';

export interface LoadTestResult {
  scenarioId: string;
  name: string;
  totalRequests: number;
  concurrency: number;
  durationMs: number;
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
  throughputReqSec: number;
  errorCount: number;
  errorRatePercent: number;
  passed: boolean;
}

function calculatePercentiles(latencies: number[]): { p50: number; p95: number; p99: number; mean: number } {
  if (latencies.length === 0) return { p50: 0, p95: 0, p99: 0, mean: 0 };
  const sorted = [...latencies].sort((a, b) => a - b);
  const p50 = sorted[Math.floor(sorted.length * 0.50)];
  const p95 = sorted[Math.floor(sorted.length * 0.95)] || sorted[sorted.length - 1];
  const p99 = sorted[Math.floor(sorted.length * 0.99)] || sorted[sorted.length - 1];
  const mean = Math.round((sorted.reduce((a, b) => a + b, 0) / sorted.length) * 100) / 100;
  return { p50, p95, p99, mean };
}

async function runConcurrentBatch<T>(
  items: T[],
  concurrency: number,
  worker: (item: T, index: number) => Promise<number>
): Promise<{ latencies: number[]; errors: number; durationMs: number }> {
  const latencies: number[] = [];
  let errors = 0;
  const start = Date.now();

  for (let i = 0; i < items.length; i += concurrency) {
    const chunk = items.slice(i, i + concurrency);
    const chunkResults = await Promise.all(
      chunk.map(async (item, idx) => {
        try {
          const latency = await worker(item, i + idx);
          return { latency, error: false };
        } catch {
          return { latency: 0, error: true };
        }
      })
    );
    for (const r of chunkResults) {
      if (r.error) errors++;
      else latencies.push(r.latency);
    }
  }

  const durationMs = Date.now() - start;
  return { latencies, errors, durationMs };
}

export async function runLoadTests(): Promise<LoadTestResult[]> {
  console.log('===============================================================');
  console.log(' LifeOS Sprint 46 — Dedicated Load Test Suite (LOAD-01..12)     ');
  console.log('===============================================================\n');

  // Authenticate primary test admin
  const loginRes = await request('/auth/login', {
    method: 'POST',
    headers: { 'x-test-suite': 'true' },
    body: { email: 'admin@lifeos.com', password: 'password123' },
  });
  const token = loginRes.data?.data?.token || '';
  if (!token) throw new Error('Load test authentication failed');

  const baseHeaders = { 'x-test-suite': 'true' };
  const results: LoadTestResult[] = [];

  // LOAD-01: 100 Concurrent Authenticated Users
  console.log('▶ Running LOAD-01: 100 Concurrent Authenticated User Sessions...');
  {
    const users = Array.from({ length: 100 }, (_, i) => ({
      email: `admin@lifeos.com`,
      password: 'password123',
      id: i,
    }));
    const res = await runConcurrentBatch(users, 20, async (u) => {
      const t0 = Date.now();
      const r = await request('/auth/login', { method: 'POST', headers: baseHeaders, body: { email: u.email, password: u.password } });
      if (r.status !== 200) throw new Error('Login failed');
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((100 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 100) * 100);
    results.push({
      scenarioId: 'LOAD-01',
      name: '100 Concurrent Authenticated Users',
      totalRequests: 100,
      concurrency: 20,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-01: 100 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s | Errors: ${errorRate}%\n`);
  }

  // LOAD-02: 500 Concurrent API Requests
  console.log('▶ Running LOAD-02: 500 Concurrent API Requests...');
  {
    const reqs = Array.from({ length: 500 }, (_, i) => i);
    const res = await runConcurrentBatch(reqs, 50, async () => {
      const t0 = Date.now();
      const r = await request('/health', { token, headers: baseHeaders });
      if (r.status !== 200) throw new Error('API failed');
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((500 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 500) * 100);
    results.push({
      scenarioId: 'LOAD-02',
      name: '500 Concurrent API Requests',
      totalRequests: 500,
      concurrency: 50,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-02: 500 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s | Errors: ${errorRate}%\n`);
  }

  // LOAD-03: 1,000 Concurrent Domain Reads
  console.log('▶ Running LOAD-03: 1,000 Concurrent Domain Reads...');
  {
    const reqs = Array.from({ length: 1000 }, (_, i) => i);
    const endpoints = ['/travel/trip', '/productivity/tasks', '/favorites', '/notifications'];
    const res = await runConcurrentBatch(reqs, 50, async (_, idx) => {
      const ep = endpoints[idx % endpoints.length];
      const t0 = Date.now();
      const r = await request(ep, { token, headers: baseHeaders });
      if (r.status !== 200) throw new Error(`Read failed on ${ep}`);
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((1000 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 1000) * 100);
    results.push({
      scenarioId: 'LOAD-03',
      name: '1,000 Concurrent Domain Reads',
      totalRequests: 1000,
      concurrency: 50,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-03: 1000 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s | Errors: ${errorRate}%\n`);
  }

  // LOAD-04: Concurrent Workspace Requests
  console.log('▶ Running LOAD-04: Concurrent Workspace Scoped Requests...');
  {
    const workspaces = ['default', 'work', 'personal', 'team_alpha', 'team_beta'];
    const reqs = Array.from({ length: 200 }, (_, i) => workspaces[i % workspaces.length]);
    const res = await runConcurrentBatch(reqs, 25, async (ws) => {
      const t0 = Date.now();
      const r = await request('/activity', { token, workspaceId: ws, headers: baseHeaders });
      if (r.status !== 200) throw new Error('Workspace query failed');
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((200 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 200) * 100);
    results.push({
      scenarioId: 'LOAD-04',
      name: 'Concurrent Workspace Requests',
      totalRequests: 200,
      concurrency: 25,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-04: 200 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s\n`);
  }

  // LOAD-05: Search Under Load
  console.log('▶ Running LOAD-05: Search Under Load...');
  {
    const queries = ['Task', 'Meeting', 'Trip', 'Budget', 'Doc', 'Alpha'];
    const reqs = Array.from({ length: 200 }, (_, i) => queries[i % queries.length]);
    const res = await runConcurrentBatch(reqs, 20, async (q) => {
      const t0 = Date.now();
      const r = await request(`/search?q=${encodeURIComponent(q)}`, { token, headers: baseHeaders });
      if (r.status !== 200) throw new Error('Search failed');
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((200 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 200) * 100);
    results.push({
      scenarioId: 'LOAD-05',
      name: 'Search Under Load',
      totalRequests: 200,
      concurrency: 20,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-05: 200 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s\n`);
  }

  // LOAD-06: Activity Ingestion Burst
  console.log('▶ Running LOAD-06: Activity Ingestion Burst...');
  {
    const reqs = Array.from({ length: 150 }, (_, i) => ({
      entityType: 'Task',
      entityId: `load_task_${Date.now()}_${i}`,
      title: `Load Task ${i}`,
    }));
    const res = await runConcurrentBatch(reqs, 25, async (item) => {
      const t0 = Date.now();
      const r = await request('/activity/view', {
        method: 'POST',
        token,
        headers: baseHeaders,
        body: item,
      });
      if (r.status !== 201) throw new Error('Activity post failed');
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((150 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 150) * 100);
    results.push({
      scenarioId: 'LOAD-06',
      name: 'Activity Ingestion Burst',
      totalRequests: 150,
      concurrency: 25,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-06: 150 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s\n`);
  }

  // LOAD-07: Automation Execution Burst
  console.log('▶ Running LOAD-07: Automation Execution Burst...');
  {
    const wfCreate = await request('/workflows', {
      method: 'POST',
      token,
      headers: baseHeaders,
      body: {
        name: 'Load Automation Workflow',
        isActive: true,
        trigger: { type: 'MANUAL', enabled: true },
        actions: [{ id: 's1', stepIndex: 0, domain: 'Notification', actionId: 'create_notification', parameters: { title: 'Burst' } }],
      },
    });
    const wfId = wfCreate.data?.data?._id;
    const reqs = Array.from({ length: 50 }, (_, i) => i);
    const res = await runConcurrentBatch(reqs, 10, async () => {
      const t0 = Date.now();
      const r = await request(`/workflows/${wfId}/execute`, { method: 'POST', token, headers: baseHeaders });
      if (r.status !== 202) throw new Error('Workflow execution trigger failed');
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((50 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 50) * 100);
    results.push({
      scenarioId: 'LOAD-07',
      name: 'Automation Execution Burst',
      totalRequests: 50,
      concurrency: 10,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-07: 50 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s\n`);
  }

  // LOAD-08: Sync Replay Burst
  console.log('▶ Running LOAD-08: Sync Replay Burst...');
  {
    const batches = Array.from({ length: 50 }, (_, i) => ({
      deviceId: `device_load_${i}`,
      operations: [
        { operationId: `op_load_${Date.now()}_${i}`, domain: 'Productivity', entityType: 'Task', action: 'CREATE', payload: { title: `Sync Task ${i}`, category: 'General' }, timestamp: new Date().toISOString() },
      ],
    }));
    const res = await runConcurrentBatch(batches, 10, async (b) => {
      const t0 = Date.now();
      const r = await request('/sync/push', { method: 'POST', token, headers: baseHeaders, body: b });
      if (r.status !== 200) throw new Error('Sync push failed');
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((50 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 50) * 100);
    results.push({
      scenarioId: 'LOAD-08',
      name: 'Sync Replay Burst',
      totalRequests: 50,
      concurrency: 10,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-08: 50 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s\n`);
  }

  // LOAD-09: Intelligence Refresh Burst
  console.log('▶ Running LOAD-09: Intelligence Refresh Burst...');
  {
    const reqs = Array.from({ length: 50 }, (_, i) => i);
    const res = await runConcurrentBatch(reqs, 10, async () => {
      const t0 = Date.now();
      const r = await request('/intelligence/dashboard', { token, headers: baseHeaders });
      if (r.status !== 200) throw new Error('Intelligence query failed');
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((50 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 50) * 100);
    results.push({
      scenarioId: 'LOAD-09',
      name: 'Intelligence Refresh Burst',
      totalRequests: 50,
      concurrency: 10,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-09: 50 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s\n`);
  }

  // LOAD-10: Concurrent AI Context Generation
  console.log('▶ Running LOAD-10: Concurrent AI Context Generation...');
  {
    const prompts = [
      'What are my priorities today?',
      'Summarize active alerts',
      'Show my recent trips',
      'Check pending tasks',
    ];
    const reqs = Array.from({ length: 30 }, (_, i) => prompts[i % prompts.length]);
    const res = await runConcurrentBatch(reqs, 6, async (p) => {
      const t0 = Date.now();
      const r = await request('/assistant/chat', { method: 'POST', token, headers: baseHeaders, body: { message: p } });
      if (r.status !== 200) throw new Error('AI Assistant failed');
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((30 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 30) * 100);
    results.push({
      scenarioId: 'LOAD-10',
      name: 'Concurrent AI Context Generation',
      totalRequests: 30,
      concurrency: 6,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-10: 30 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s\n`);
  }

  // LOAD-11: Mixed Realistic Workload
  console.log('▶ Running LOAD-11: Mixed Realistic Workload...');
  {
    const mixedWorkload = Array.from({ length: 100 }, (_, i) => i);
    const res = await runConcurrentBatch(mixedWorkload, 20, async (_, idx) => {
      const t0 = Date.now();
      const op = idx % 5;
      if (op === 0) await request('/travel/trip', { token, headers: baseHeaders });
      else if (op === 1) await request('/activity', { token, headers: baseHeaders });
      else if (op === 2) await request('/intelligence/daily-brief', { token, headers: baseHeaders });
      else if (op === 3) await request('/search?q=Task', { token, headers: baseHeaders });
      else await request('/notifications', { token, headers: baseHeaders });
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((100 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 100) * 100);
    results.push({
      scenarioId: 'LOAD-11',
      name: 'Mixed Realistic Workload',
      totalRequests: 100,
      concurrency: 20,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-11: 100 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s\n`);
  }

  // LOAD-12: Sustained Workload
  console.log('▶ Running LOAD-12: Sustained Workload (150 requests sustained)...');
  {
    const sustainedReqs = Array.from({ length: 150 }, (_, i) => i);
    const res = await runConcurrentBatch(sustainedReqs, 15, async () => {
      const t0 = Date.now();
      const r = await request('/intelligence/dashboard', { token, headers: baseHeaders });
      if (r.status !== 200) throw new Error('Sustained query failed');
      return Date.now() - t0;
    });
    const stats = calculatePercentiles(res.latencies);
    const throughput = Math.round((150 / (res.durationMs / 1000)) * 10) / 10;
    const errorRate = Math.round((res.errors / 150) * 100);
    results.push({
      scenarioId: 'LOAD-12',
      name: 'Sustained Workload',
      totalRequests: 150,
      concurrency: 15,
      durationMs: res.durationMs,
      p50Ms: stats.p50,
      p95Ms: stats.p95,
      p99Ms: stats.p99,
      throughputReqSec: throughput,
      errorCount: res.errors,
      errorRatePercent: errorRate,
      passed: errorRate === 0,
    });
    console.log(`   LOAD-12: 150 reqs in ${res.durationMs}ms | P50: ${stats.p50}ms | P95: ${stats.p95}ms | Throughput: ${throughput} req/s\n`);
  }

  console.log('===============================================================');
  let passCount = 0;
  results.forEach(r => {
    if (r.passed) passCount++;
    console.log(`[${r.passed ? '✅ PASS' : '❌ FAIL'}] ${r.scenarioId}: ${r.name} -> P50: ${r.p50Ms}ms | P95: ${r.p95Ms}ms | Throughput: ${r.throughputReqSec} req/s | Errors: ${r.errorRatePercent}%`);
  });
  console.log('===============================================================');
  console.log(`TOTAL LOAD SCENARIOS: ${results.length} | PASSED: ${passCount} | FAILED: ${results.length - passCount}`);
  console.log('===============================================================\n');

  return results;
}

if (require.main === module) {
  runLoadTests()
    .then((results) => {
      const allPassed = results.every(r => r.passed);
      process.exit(allPassed ? 0 : 1);
    })
    .catch((err) => {
      console.error('Load tests failed:', err);
      process.exit(1);
    });
}
