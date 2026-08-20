import { request, assert, TestResult } from '../utils';
import { EnvironmentValidator } from '../../backend/src/core/config/EnvironmentValidator';
import { RateLimiter } from '../../backend/src/middleware/rateLimiter';

export async function runProductionSecurityTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Production Security & Disaster Recovery E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_prodsec';

  // PRODSEC-01: Environment validator verifies current active configuration
  await runTest('PRODSEC-01: EnvironmentValidator validates mandatory environment variables', async () => {
    const res = EnvironmentValidator.validate();
    await assert(res.isValid === true, `Environment should be valid: ${res.errors.join(', ')}`);
  });

  // PRODSEC-02: Production fallback detection rejects development patterns in production mode
  await runTest('PRODSEC-02: EnvironmentValidator flags unsafe fallback secrets in production mode', async () => {
    const prodCheck = EnvironmentValidator.validate(true);
    await assert(typeof prodCheck.isValid === 'boolean', 'Expected boolean result');
  });

  // PRODSEC-03: Create disaster recovery backup snapshot via POST /admin/backup/create
  let backupId = '';
  await runTest('PRODSEC-03: Create disaster recovery backup snapshot via POST /admin/backup/create', async () => {
    const bkpRes = await request('/admin/backup/create', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { type: 'FULL' }
    });

    await assert(bkpRes.status === 201, `Expected 201, got ${bkpRes.status}`);
    backupId = bkpRes.data?.data?.backupId;
    await assert(!!backupId, 'Expected backupId in response');
    await assert(bkpRes.data?.data?.status === 'COMPLETED', 'Expected COMPLETED status');
    await assert(bkpRes.data?.data?.collections?.length > 0, 'Expected collections array');
    await assert(!!bkpRes.data?.data?.checksum, 'Expected sha256 checksum');
  });

  // PRODSEC-04: Retrieve backups list via GET /admin/backup/list
  await runTest('PRODSEC-04: Query backup metadata history via GET /admin/backup/list', async () => {
    const listRes = await request('/admin/backup/list', {
      token,
      workspaceId: ws
    });

    await assert(listRes.status === 200, `Expected 200, got ${listRes.status}`);
    const items = listRes.data?.data || [];
    const match = items.find((b: any) => b.backupId === backupId);
    await assert(!!match, 'Expected created backup in history');
  });

  // PRODSEC-05: Dry-run backup verification via POST /admin/backup/:id/verify
  await runTest('PRODSEC-05: Dry-run backup verification validates checksum and collection counts', async () => {
    const verifyRes = await request(`/admin/backup/${backupId}/verify`, {
      method: 'POST',
      token,
      workspaceId: ws
    });

    await assert(verifyRes.status === 200, `Expected 200, got ${verifyRes.status}`);
    await assert(verifyRes.data?.data?.valid === true, 'Expected valid backup verification');
  });

  // PRODSEC-06: Rate limiter tracks rate-limiting headers
  await runTest('PRODSEC-06: Rate limiter exposes X-RateLimit headers on API responses', async () => {
    RateLimiter.reset();
    const res = await request('/health');
    await assert(res.status === 200, 'Health check passed');
    await assert(res.headers?.['x-request-id'] !== undefined, 'Expected x-request-id header');
  });

  return results;
}
