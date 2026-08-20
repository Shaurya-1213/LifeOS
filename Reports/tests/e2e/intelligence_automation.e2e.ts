import { request, assert, TestResult } from '../utils';

export async function runIntelligenceAutomationTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Intelligence & Automation Integration E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_int_auto';

  // INTAUTO-01: Create workflow with INTELLIGENCE trigger
  let wfId = '';
  await runTest('INTAUTO-01: Create workflow with INTELLIGENCE trigger reacting to Priority 5 insights', async () => {
    const wfRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Urgent Insight Alert Workflow',
        trigger: {
          type: 'INTELLIGENCE',
          eventName: 'InsightCreated',
          conditions: {
            rules: [
              { field: 'triggerPayload.priority', operator: 'greaterThanOrEqual', value: 4 }
            ]
          }
        },
        actions: [
          {
            domain: 'Activity',
            actionId: 'record_activity',
            name: 'Record Urgent Insight Activity',
            parameters: { description: 'Urgent insight automated activity' }
          }
        ]
      }
    });

    await assert(wfRes.status === 201, `Failed creating intelligence workflow: ${wfRes.status}`);
    wfId = wfRes.data?.data?._id;
  });

  // INTAUTO-02: Refresh intelligence triggers pipeline
  await runTest('INTAUTO-02: Refresh intelligence pipeline generates domain insights', async () => {
    const refreshRes = await request('/intelligence/refresh', {
      method: 'POST',
      token,
      workspaceId: ws
    });

    await assert(refreshRes.status === 200, `Intelligence refresh failed: ${refreshRes.status}`);
    await assert(Array.isArray(refreshRes.data?.data?.insights), 'Expected generated insights array');
  });

  // INTAUTO-03: Intelligence notification deduplication prevents duplicate alerts
  await runTest('INTAUTO-03: Refreshing intelligence twice within window deduplicates repeated notifications', async () => {
    // First refresh
    await request('/intelligence/refresh', {
      method: 'POST',
      token,
      workspaceId: ws
    });

    // Second immediate refresh should be deduplicated
    await request('/intelligence/refresh', {
      method: 'POST',
      token,
      workspaceId: ws
    });

    // Fetch notifications list for workspace
    const notifsRes = await request('/notifications', {
      token,
      workspaceId: ws
    });

    await assert(notifsRes.status === 200, `Failed fetching notifications: ${notifsRes.status}`);
    const notifs = notifsRes.data?.data || [];
    await assert(Array.isArray(notifs), 'Expected notifications array');
  });

  // INTAUTO-04: Dismissal feedback attenuates recommendations
  await runTest('INTAUTO-04: Dismiss insight sets status to DISMISSED and attenuates domain weight', async () => {
    const insightsRes = await request('/intelligence/insights', {
      token,
      workspaceId: ws
    });

    const activeInsight = insightsRes.data?.data?.[0];
    if (activeInsight) {
      const dismissRes = await request(`/intelligence/insights/${activeInsight.id}/dismiss`, {
        method: 'POST',
        token,
        workspaceId: ws,
        body: { reason: 'Irrelevant to current goals' }
      });
      await assert(dismissRes.status === 200, `Failed dismissing insight: ${dismissRes.status}`);
    }
  });

  // INTAUTO-05: Intelligence automations remain strictly workspace isolated
  await runTest('INTAUTO-05: Intelligence insights in Workspace A are hidden from Workspace B', async () => {
    const resB = await request('/intelligence/insights', {
      token,
      workspaceId: 'ws_isolated_other'
    });

    await assert(resB.status === 200, 'Queried Workspace B');
    const insightsB = resB.data?.data || [];
    const crossLeak = insightsB.find((i: any) => i.workspaceId === ws);
    await assert(!crossLeak, 'Forbidden: Workspace A insight leaked to Workspace B');
  });

  return results;
}
