import { request, assert, TestResult } from '../utils';

export async function runProductionHealthTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Production Health & Readiness E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  // HEALTH-01: Basic health endpoint returns 200 without internal secrets
  await runTest('HEALTH-01: Basic health probe returns status ok without secrets', async () => {
    const res = await request('/health');
    await assert(res.status === 200, `Expected 200, got ${res.status}`);
    await assert(res.data?.status === 'ok', 'Expected status ok');
    await assert(!res.data?.jwtSecret, 'Must not leak jwtSecret');
    await assert(!res.data?.mongoUri, 'Must not leak mongoUri');
  });

  // HEALTH-02: Liveness probe returns process status and uptime
  await runTest('HEALTH-02: Liveness probe reports operational process status and uptime', async () => {
    const res = await request('/health/live');
    await assert(res.status === 200, `Expected 200, got ${res.status}`);
    await assert(res.data?.status === 'UP', 'Expected status UP');
    await assert(typeof res.data?.uptimeSeconds === 'number', 'Expected uptimeSeconds');
  });

  // HEALTH-03: Deep readiness probe checks all major subsystems
  await runTest('HEALTH-03: Deep readiness probe checks database, eventbus, and automation state', async () => {
    const res = await request('/health/ready');
    await assert(res.status === 200, `Expected 200, got ${res.status}`);
    await assert(res.data?.status === 'READY', 'Expected status READY');
    await assert(res.data?.subsystems?.database === 'PASS', 'Expected database PASS');
    await assert(res.data?.subsystems?.eventBus === 'PASS', 'Expected eventBus PASS');
    await assert(res.data?.subsystems?.automation === 'PASS', 'Expected automation PASS');
  });

  // HEALTH-04: Health endpoints are accessible without authentication header
  await runTest('HEALTH-04: Health endpoints are publicly accessible for load balancers without auth', async () => {
    const res = await request('/health');
    await assert(res.status === 200, 'Health check should not require authentication');
  });

  // HEALTH-05: Authenticated endpoint rejects unauthenticated caller with 401
  await runTest('HEALTH-05: Protected business endpoints reject unauthenticated caller with 401', async () => {
    const res = await request('/dashboard');
    await assert(res.status === 401, `Expected 401, got ${res.status}`);
  });

  return results;
}
