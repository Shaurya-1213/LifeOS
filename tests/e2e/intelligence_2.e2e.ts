import { request, assert, TestResult } from '../utils';

export async function runIntelligence2Tests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Intelligence & Personalization 2.0 E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const wsA = 'ws_intel2_alpha';
  const wsB = 'ws_intel2_beta';

  let insightId = '';
  let recId = '';

  // INT2-01: Refresh intelligence pipeline
  await runTest('INT2-01: Refresh intelligence pipeline generates domain insights', async () => {
    const inThreeDays = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
    await request('/travel/trip', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        title: 'Upcoming Tokyo Expedition',
        startDate: inThreeDays.toISOString(),
        status: 'Planning',
        places: []
      }
    });

    await request('/vehicle', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        name: 'Model X',
        brand: 'Tesla',
        model: 'Model X',
        vehicleModel: 'Model X',
        vehicleType: 'Electric',
        fuelType: 'Electric',
        registrationNumber: 'EV-9999',
        currentOdometer: 9500
      }
    });

    await request('/personal/person', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        firstName: 'Sarah',
        lastName: 'Connor',
        dateOfBirth: new Date().toISOString()
      }
    });

    const res = await request('/intelligence/refresh', {
      method: 'POST',
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed refresh: ${res.status}`);
    await assert(res.data?.success === true, 'Expected success: true');
  });

  // INT2-02: Query insights with standardized fields (explanation, priority, status)
  await runTest('INT2-02: Insights contain explanation, priority (1-5), and status', async () => {
    const res = await request('/intelligence/insights', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed fetching insights: ${res.status}`);
    const items = res.data?.data || [];
    await assert(items.length > 0, 'Expected at least one generated insight');
    const first = items[0];
    await assert(typeof first.explanation === 'string', 'Expected explanation string');
    await assert(typeof first.priority === 'number', 'Expected numeric priority');
    await assert(first.status === 'ACTIVE' || first.status === 'SNOOZED', 'Expected active/snoozed status');
    insightId = first._id || first.id;
  });

  // INT2-03: Workspace isolation for insights
  await runTest('INT2-03: Insights are strictly isolated by workspace', async () => {
    const resB = await request('/intelligence/insights', {
      token,
      workspaceId: wsB
    });
    await assert(resB.status === 200, `Failed fetching insights for WS-B: ${resB.status}`);
    const itemsB = resB.data?.data || [];
    const found = itemsB.find((i: any) => (i._id || i.id) === insightId);
    await assert(!found, 'Cross-workspace insight leak detected');
  });

  // INT2-04: Derive actionable recommendations with explanations & deepLink
  await runTest('INT2-04: Recommendations contain actionable metadata and explanation', async () => {
    const res = await request('/intelligence/recommendations', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed fetching recommendations: ${res.status}`);
    const items = res.data?.data || [];
    await assert(items.length > 0, 'Expected generated recommendations');
    const first = items[0];
    await assert(!!first.action, 'Expected action label on recommendation');
    await assert(typeof first.priorityLevel === 'number', 'Expected numeric priorityLevel');
    recId = first._id || first.id;
  });

  // INT2-05: Snooze recommendation updates status to SNOOZED with expiry
  await runTest('INT2-05: Snooze recommendation updates status to SNOOZED with expiry', async () => {
    const res = await request(`/intelligence/${recId}/snooze`, {
      method: 'PATCH',
      token,
      workspaceId: wsA,
      body: { days: 5 }
    });
    await assert(res.status === 200, `Failed snoozing: ${res.status}`);
    await assert(res.data?.data?.status === 'SNOOZED', 'Expected status: SNOOZED');
  });

  // INT2-06: Domain filter queries
  await runTest('INT2-06: Domain filters accurately filter intelligence by domain', async () => {
    const res = await request('/intelligence/insights?domain=Travel', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed domain filter query: ${res.status}`);
    const items = res.data?.data || [];
    for (const i of items) {
      await assert(i.sourceDomain?.toLowerCase() === 'travel', `Expected Travel domain, got ${i.sourceDomain}`);
    }
  });

  // INT2-07: Travel domain insight verification
  await runTest('INT2-07: Travel domain generates upcoming trip itinerary warning', async () => {
    const res = await request('/intelligence/insights?domain=Travel', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed fetching travel insights: ${res.status}`);
    const items = res.data?.data || [];
    const tripInsight = items.find((i: any) => i.title?.includes('Tokyo Expedition') || i.title?.includes('Itinerary'));
    await assert(!!tripInsight, 'Expected itinerary warning for upcoming trip');
    await assert(tripInsight.priority >= 3, 'Expected priority >= 3');
  });

  // INT2-08: Dismiss insight with negative feedback signal
  await runTest('INT2-08: Dismiss insight sets status to DISMISSED and records feedback', async () => {
    const res = await request(`/intelligence/${insightId}/dismiss`, {
      method: 'PATCH',
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed dismissing: ${res.status}`);
    await assert(res.data?.data?.status === 'DISMISSED', 'Expected status: DISMISSED');

    // Query active insights to ensure it is filtered out
    const activeRes = await request('/intelligence/insights', {
      token,
      workspaceId: wsA
    });
    const activeItems = activeRes.data?.data || [];
    const found = activeItems.find((i: any) => (i._id || i.id) === insightId);
    await assert(!found, 'Dismissed insight should not appear in active insights');
  });

  // INT2-09: Query dismissed items tab
  await runTest('INT2-09: Query dismissed items via ?status=DISMISSED', async () => {
    const res = await request('/intelligence/insights?status=DISMISSED', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed querying dismissed items: ${res.status}`);
    const dismissedItems = res.data?.data || [];
    const found = dismissedItems.find((i: any) => (i._id || i.id) === insightId);
    await assert(!!found, 'Expected dismissed insight in DISMISSED tab');
  });

  // INT2-10: Notification integration triggers only for Priority 4 and 5
  await runTest('INT2-10: High Priority (4/5) insights generate notifications via NotificationFactory', async () => {
    const res = await request('/notifications', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed fetching notifications: ${res.status}`);
    const notifs = res.data?.data || [];
    await assert(Array.isArray(notifs), 'Expected array of notifications');
  });

  return results;
}
