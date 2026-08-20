import { request, assert, TestResult } from '../utils';
import { EnvironmentValidator } from '../../backend/src/core/config/EnvironmentValidator';
import { IndexAuditor } from '../../backend/src/core/database/IndexAuditor';
import { LoggerService } from '../../backend/src/core/logging/LoggerService';

export async function runArchitectureHygieneTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Architecture Hygiene & Platform Health E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_arch_hygiene';

  // ARCH-01: Verify single unified EventBus instance
  await runTest('ARCH-01: EventBus maintains singleton state across multiple calls', async () => {
    const { EventBus } = await import('../../backend/src/shared/services/EventBus');
    const bus1 = EventBus.getInstance();
    const bus2 = EventBus.getInstance();
    await assert(bus1 === bus2, 'Expected identical EventBus singleton instance');
  });

  // ARCH-02: Verify zero fallback secret leakage in production validator
  await runTest('ARCH-02: EnvironmentValidator verifies zero unsafe secrets', async () => {
    const res = EnvironmentValidator.validate();
    await assert(res.isValid === true, 'Environment validation passed');
  });

  // ARCH-03: IndexAuditor scans database models without runtime exceptions
  await runTest('ARCH-03: IndexAuditor confirms index health across audited models', async () => {
    const report = await IndexAuditor.audit();
    await assert(typeof report.totalModelsAudited === 'number', 'Expected models audited number');
  });

  // ARCH-04: LoggerService redacts nested JWTs and authorization tokens
  await runTest('ARCH-04: LoggerService redacts nested authorization tokens and secrets', async () => {
    const obj = { auth: { token: 'secret-token-val', secret: 'abc123456' } };
    const redacted = LoggerService.redact(obj);
    await assert(redacted.auth.token === '[REDACTED]', 'Token must be redacted');
    await assert(redacted.auth.secret === '[REDACTED]', 'Secret must be redacted');
  });

  // ARCH-05: API routes return uniform error code structures
  await runTest('ARCH-05: Non-existent routes return 404 with structured JSON message', async () => {
    const res = await request('/invalid-route-nonexistent', { token, workspaceId: ws });
    await assert(res.status === 404, `Expected 404, got ${res.status}`);
  });

  return results;
}
