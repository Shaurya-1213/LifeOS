import { request, assert, TestResult } from '../utils';

export async function runSecurityAuditTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Security Audit Trail 2.0 E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_sec_audit';

  // AUDIT-01: Record a security audit event
  let eventId = '';
  await runTest('AUDIT-01: Record security audit event via POST /security/audit-events', async () => {
    const recRes = await request('/security/audit-events', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        action: 'CONFIG_CHANGE',
        severity: 'WARNING',
        resourceType: 'SecurityPolicy',
        resourceId: 'pol_123',
        details: { change: 'Updated rate limit threshold' }
      }
    });

    await assert(recRes.status === 201, `Expected 201, got ${recRes.status}`);
    eventId = recRes.data?.data?.eventId;
    await assert(!!eventId, 'Expected eventId in response');
  });

  // AUDIT-02: Query security audit events list via GET /security/audit-events
  await runTest('AUDIT-02: Retrieve security audit trail via GET /security/audit-events', async () => {
    const listRes = await request('/security/audit-events', {
      token,
      workspaceId: ws
    });

    await assert(listRes.status === 200, `Expected 200, got ${listRes.status}`);
    const events = listRes.data?.data || [];
    const match = events.find((e: any) => e.eventId === eventId);
    await assert(!!match, 'Expected recorded security event in audit trail');
    await assert(match.action === 'CONFIG_CHANGE', 'Expected CONFIG_CHANGE action');
  });

  // AUDIT-03: Security audit events are isolated by workspace
  await runTest('AUDIT-03: Security audit events are isolated within workspace context', async () => {
    const resB = await request('/security/audit-events', {
      token,
      workspaceId: 'ws_other_security'
    });

    await assert(resB.status === 200, 'Queried other workspace');
    const leaked = (resB.data?.data || []).find((e: any) => e.workspaceId === ws);
    await assert(!leaked, 'Forbidden: Security event leaked into different workspace');
  });

  // AUDIT-04: Filter security audit trail by severity
  await runTest('AUDIT-04: Filter security audit trail by severity level', async () => {
    const warnRes = await request('/security/audit-events?severity=WARNING', {
      token,
      workspaceId: ws
    });

    await assert(warnRes.status === 200, `Expected 200, got ${warnRes.status}`);
    const events = warnRes.data?.data || [];
    for (const ev of events) {
      await assert(ev.severity === 'WARNING', `Expected severity WARNING, got ${ev.severity}`);
    }
  });

  // AUDIT-05: Unauthenticated access to security audit trail returns 401
  await runTest('AUDIT-05: Unauthenticated request to security audit trail returns 401', async () => {
    const unauthRes = await request('/security/audit-events', {
      workspaceId: ws
    });

    await assert(unauthRes.status === 401, `Expected 401, got ${unauthRes.status}`);
  });

  // AUDIT-06: Sensitive details in recorded audit events are redacted
  await runTest('AUDIT-06: Security audit event auto-redacts sensitive password/token fields', async () => {
    const recRes = await request('/security/audit-events', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        action: 'API_KEY_CHANGE',
        severity: 'INFO',
        details: { apiKey: 'secret_key_12345', password: 'plainPassword' }
      }
    });

    await assert(recRes.status === 201, 'Recorded event');
    const details = recRes.data?.data?.details;
    await assert(details?.apiKey === '[REDACTED]', 'apiKey must be redacted');
    await assert(details?.password === '[REDACTED]', 'password must be redacted');
  });

  return results;
}
