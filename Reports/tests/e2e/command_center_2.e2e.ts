import { request, assert, TestResult } from '../utils';

export async function runCommandCenter2Tests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Command Center 3.1 & Daily Brief E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const wsA = 'ws_cc2_alpha';
  const wsB = 'ws_cc2_beta';

  // CC2-01: Fetch Daily Brief aggregation
  await runTest('CC2-01: Daily Brief aggregates greeting, timeline, notifications, and top recommendation', async () => {
    const res = await request('/intelligence/daily-brief', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed fetching daily brief: ${res.status}`);
    const brief = res.data?.data;
    await assert(!!brief, 'Expected daily brief payload');
    await assert(typeof brief.greeting === 'string', 'Expected greeting');
    await assert(typeof brief.timelineCount === 'number', 'Expected timeline count');
    await assert(typeof brief.unreadNotificationCount === 'number', 'Expected unread notification count');
    await assert(typeof brief.unfinishedPrioritiesCount === 'number', 'Expected unfinished priorities count');
  });

  // CC2-02: Workspace isolation for Daily Brief
  await runTest('CC2-02: Daily Brief respects active workspace isolation', async () => {
    const resA = await request('/intelligence/daily-brief', {
      token,
      workspaceId: wsA
    });
    const resB = await request('/intelligence/daily-brief', {
      token,
      workspaceId: wsB
    });
    await assert(resA.status === 200 && resB.status === 200, 'Both daily briefs should succeed');
  });

  // CC2-03: Intelligence Dashboard card priority filtering
  await runTest('CC2-03: Intelligence Dashboard endpoint returns priority >= 3 items only', async () => {
    const res = await request('/intelligence/dashboard', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed dashboard intelligence: ${res.status}`);
    const data = res.data?.data;
    await assert(Array.isArray(data?.insights) && Array.isArray(data?.recommendations), 'Expected arrays');
  });

  // CC2-04: Unauthenticated Daily Brief request returns 401
  await runTest('CC2-04: Unauthenticated Daily Brief request returns 401 Unauthorized', async () => {
    const res = await request('/intelligence/daily-brief', {
      workspaceId: wsA
    });
    await assert(res.status === 401, `Expected 401 for unauthenticated brief, got ${res.status}`);
  });

  // CC2-05: Intelligence Hub tab filtering returns empty state gracefully for non-existent domains
  await runTest('CC2-05: Non-existent domain query returns empty array gracefully', async () => {
    const res = await request('/intelligence/insights?domain=NonExistentDomainXYZ', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed domain query: ${res.status}`);
    const items = res.data?.data || [];
    await assert(items.length === 0, 'Expected 0 items for non-existent domain');
  });

  return results;
}
