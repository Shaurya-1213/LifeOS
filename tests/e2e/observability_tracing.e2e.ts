import { request, assert, TestResult } from '../utils';
import { LoggerService } from '../../backend/src/core/logging/LoggerService';

export async function runObservabilityTracingTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Distributed Tracing & Structured Logging E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_trace_test';

  // OBS2-01: Backend automatically assigns and returns x-request-id header
  await runTest('OBS2-01: API responses include unique x-request-id header', async () => {
    const res = await request('/health');
    await assert(res.status === 200, 'Health endpoint ok');
    await assert(!!res.headers?.['x-request-id'], 'Expected x-request-id in response headers');
  });

  // OBS2-02: Client-provided x-correlation-id is preserved in response headers
  await runTest('OBS2-02: Client-provided x-correlation-id is preserved in response headers', async () => {
    const clientCorrelationId = `test_client_corr_${Date.now()}`;
    const res = await request('/health', {
      headers: {
        'x-correlation-id': clientCorrelationId
      }
    });

    await assert(res.status === 200, 'Health check passed');
    await assert(
      res.headers?.['x-correlation-id'] === clientCorrelationId,
      `Expected preserved correlation ID ${clientCorrelationId}, got ${res.headers?.['x-correlation-id']}`
    );
  });

  // OBS2-03: Sensitive password and token fields are automatically redacted by LoggerService
  await runTest('OBS2-03: Sensitive credential fields are redacted from logs and audit records', async () => {
    const payload = {
      user: 'admin',
      password: 'superSecretPassword',
      accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMyJ9.signature',
      apiKey: 'sk-1234567890abcdef'
    };

    const redacted = LoggerService.redact(payload);
    await assert(redacted.user === 'admin', 'Safe fields should remain unredacted');
    await assert(redacted.password === '[REDACTED]', 'Password should be redacted');
    await assert(redacted.accessToken === '[REDACTED]', 'Access token should be redacted');
    await assert(redacted.apiKey === '[REDACTED]', 'API key should be redacted');
  });

  // OBS2-04: Standalone JWT strings are redacted by pattern
  await runTest('OBS2-04: Standalone JWT strings in log payloads are redacted by pattern', async () => {
    const rawJwt = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
    const redacted = LoggerService.redact(rawJwt);
    await assert(redacted === '[REDACTED_JWT]', 'Expected [REDACTED_JWT]');
  });

  // OBS2-05: Internal database flags (__v) are stripped from structured logs
  await runTest('OBS2-05: Mongoose internal properties (__v) are stripped from logs', async () => {
    const mongoDoc = { _id: '123', __v: 0, title: 'Note' };
    const redacted = LoggerService.redact(mongoDoc);
    await assert(redacted.__v === undefined, '__v should be stripped');
    await assert(redacted.title === 'Note', 'title should remain');
  });

  // OBS2-06: Database index auditor verifies model indexing status
  await runTest('OBS2-06: IndexAuditor generates structured audit report without exceptions', async () => {
    const { IndexAuditor } = await import('../../backend/src/core/database/IndexAuditor');
    const report = await IndexAuditor.audit();
    await assert(report.totalModelsAudited > 0, 'Expected models audited');
    await assert(typeof report.healthyModels === 'number', 'Expected healthy count');
  });

  return results;
}
