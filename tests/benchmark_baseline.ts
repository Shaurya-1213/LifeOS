import { request } from './utils';

export interface MeasurementResult {
  surface: string;
  endpoint: string;
  method: string;
  samples: number;
  p50: number;
  p95: number;
  p99: number;
  min: number;
  max: number;
  mean: number;
  throughputReqSec: number;
  errorRatePercent: number;
  payloadSizeBytes: number;
}

function calculatePercentiles(latencies: number[]): { p50: number; p95: number; p99: number; min: number; max: number; mean: number } {
  if (latencies.length === 0) return { p50: 0, p95: 0, p99: 0, min: 0, max: 0, mean: 0 };
  const sorted = [...latencies].sort((a, b) => a - b);
  const p50 = sorted[Math.floor(sorted.length * 0.50)];
  const p95 = sorted[Math.floor(sorted.length * 0.95)] || sorted[sorted.length - 1];
  const p99 = sorted[Math.floor(sorted.length * 0.99)] || sorted[sorted.length - 1];
  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const mean = Math.round((sorted.reduce((a, b) => a + b, 0) / sorted.length) * 100) / 100;
  return { p50, p95, p99, min, max, mean };
}

export async function runBaselineBenchmark(): Promise<MeasurementResult[]> {
  console.log('=== Starting Real Baseline Benchmark Measurements ===\n');

  // Authenticate first
  const loginRes = await request('/auth/login', {
    method: 'POST',
    body: { email: 'admin@lifeos.com', password: 'password123' },
  });
  const token = loginRes.data?.data?.token || '';
  if (!token) {
    throw new Error('Authentication failed for benchmark');
  }

  const results: MeasurementResult[] = [];

  const scenarios: {
    surface: string;
    endpoint: string;
    method: string;
    body?: any;
    iterations: number;
  }[] = [
    { surface: 'Authentication', endpoint: '/auth/login', method: 'POST', body: { email: 'admin@lifeos.com', password: 'password123' }, iterations: 20 },
    { surface: 'Workspace resolution', endpoint: '/workspaces', method: 'GET', iterations: 25 },
    { surface: 'Domain GET', endpoint: '/travel/trip', method: 'GET', iterations: 25 },
    { surface: 'Domain POST', endpoint: '/productivity/tasks', method: 'POST', body: { title: 'Baseline Benchmark Task', category: 'Work', priority: 'MEDIUM', status: 'TODO' }, iterations: 20 },
    { surface: 'Global Search', endpoint: '/search?q=Task', method: 'GET', iterations: 25 },
    { surface: 'Activity', endpoint: '/activity', method: 'GET', iterations: 25 },
    { surface: 'Favorites', endpoint: '/favorites', method: 'GET', iterations: 25 },
    { surface: 'Recently Viewed', endpoint: '/activity?action=VIEW', method: 'GET', iterations: 25 },
    { surface: 'Lifecycle', endpoint: '/lifecycle/recently-deleted', method: 'GET', iterations: 25 },
    { surface: 'Intelligence', endpoint: '/intelligence/dashboard', method: 'GET', iterations: 25 },
    { surface: 'Daily Brief', endpoint: '/intelligence/daily-brief', method: 'GET', iterations: 25 },
    { surface: 'Workflow creation', endpoint: '/workflows', method: 'POST', body: { name: 'Benchmark Workflow', isActive: true, trigger: { type: 'MANUAL', enabled: true }, actions: [{ id: 'step_1', stepIndex: 0, domain: 'Notification', actionId: 'create_notification', parameters: { title: 'Workflow created task' } }] }, iterations: 20 },
    { surface: 'Workflow execution history', endpoint: '/workflows/executions', method: 'GET', iterations: 25 },
    { surface: 'Sync', endpoint: '/sync/status', method: 'GET', iterations: 25 },
    { surface: 'Notifications', endpoint: '/notifications', method: 'GET', iterations: 25 },
    { surface: 'AI Assistant', endpoint: '/assistant/chat', method: 'POST', body: { message: 'Summarize my current status' }, iterations: 20 },
    { surface: 'AI Context generation', endpoint: '/assistant/chat', method: 'POST', body: { message: 'What tasks are pending today?' }, iterations: 20 },
  ];

  for (const sc of scenarios) {
    const latencies: number[] = [];
    let errors = 0;
    let totalPayloadBytes = 0;
    const startTotalTime = Date.now();

    for (let i = 0; i < sc.iterations; i++) {
      const start = Date.now();
      try {
        const res = await request(sc.endpoint, {
          method: sc.method,
          token,
          body: sc.body,
        });
        const duration = Date.now() - start;
        latencies.push(duration);
        if (res.status >= 400) {
          errors++;
        }
        if (res.data) {
          totalPayloadBytes += JSON.stringify(res.data).length;
        }
      } catch (err) {
        latencies.push(Date.now() - start);
        errors++;
      }
    }

    const totalDurationSec = (Date.now() - startTotalTime) / 1000;
    const throughput = Math.round((sc.iterations / (totalDurationSec || 1)) * 10) / 10;
    const stats = calculatePercentiles(latencies);
    const avgPayload = sc.iterations > 0 ? Math.round(totalPayloadBytes / sc.iterations) : 0;
    const errorRate = Math.round((errors / sc.iterations) * 100);

    const record: MeasurementResult = {
      surface: sc.surface,
      endpoint: sc.endpoint,
      method: sc.method,
      samples: sc.iterations,
      p50: stats.p50,
      p95: stats.p95,
      p99: stats.p99,
      min: stats.min,
      max: stats.max,
      mean: stats.mean,
      throughputReqSec: throughput,
      errorRatePercent: errorRate,
      payloadSizeBytes: avgPayload,
    };

    results.push(record);
    console.log(`[${sc.surface}] ${sc.method} ${sc.endpoint} -> P50: ${stats.p50}ms | P95: ${stats.p95}ms | P99: ${stats.p99}ms | Throughput: ${throughput} req/s | Errors: ${errorRate}% | Payload: ${avgPayload}B`);
  }

  // Measure Workflow execution separately with created workflow
  const wfCreate = await request('/workflows', {
    method: 'POST',
    token,
    body: { name: 'Execution Benchmark Workflow', isActive: true, trigger: { type: 'MANUAL', enabled: true }, actions: [{ id: 'step_1', stepIndex: 0, domain: 'Notification', actionId: 'create_notification', parameters: { title: 'Bench Notification' } }] },
  });
  const workflowId = wfCreate.data?.data?._id || wfCreate.data?.data?.id;
  if (workflowId) {
    const latencies: number[] = [];
    let errors = 0;
    let totalPayload = 0;
    const startTotal = Date.now();
    for (let i = 0; i < 20; i++) {
      const start = Date.now();
      const res = await request(`/workflows/${workflowId}/execute`, {
        method: 'POST',
        token,
      });
      latencies.push(Date.now() - start);
      if (res.status >= 400) errors++;
      if (res.data) totalPayload += JSON.stringify(res.data).length;
    }
    const totalSec = (Date.now() - startTotal) / 1000;
    const stats = calculatePercentiles(latencies);
    results.push({
      surface: 'Workflow execution',
      endpoint: `/workflows/:id/execute`,
      method: 'POST',
      samples: 20,
      p50: stats.p50,
      p95: stats.p95,
      p99: stats.p99,
      min: stats.min,
      max: stats.max,
      mean: stats.mean,
      throughputReqSec: Math.round((20 / (totalSec || 1)) * 10) / 10,
      errorRatePercent: Math.round((errors / 20) * 100),
      payloadSizeBytes: Math.round(totalPayload / 20),
    });
    console.log(`[Workflow execution] POST /workflows/:id/execute -> P50: ${stats.p50}ms | P95: ${stats.p95}ms | P99: ${stats.p99}ms | Throughput: ${Math.round((20 / (totalSec || 1)) * 10) / 10} req/s | Errors: ${Math.round((errors / 20) * 100)}% | Payload: ${Math.round(totalPayload / 20)}B`);
  }

  return results;
}

if (require.main === module) {
  runBaselineBenchmark()
    .then((res) => {
      console.log('\n=== Baseline Measurement Complete ===');
      console.log(JSON.stringify(res, null, 2));
    })
    .catch((err) => {
      console.error('Benchmark failed:', err);
      process.exit(1);
    });
}
