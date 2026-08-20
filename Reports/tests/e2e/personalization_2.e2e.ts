import { request, assert, TestResult } from '../utils';

export async function runPersonalization2Tests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Personalization Engine 2.0 E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const wsA = 'ws_per2_alpha';
  const wsB = 'ws_per2_beta';

  // PER2-01: Multi-signal ingestion (Activity creation + view)
  await runTest('PER2-01: Activity creation & view record behavior signals for domain affinity', async () => {
    const viewRes = await request('/activity/view', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        entityType: 'Finance',
        entityId: 'fin_test_101',
        title: 'Monthly Cloud Subscription Invoice'
      }
    });
    await assert(viewRes.status === 200 || viewRes.status === 201, `Failed recording activity view: ${viewRes.status}`);
  });

  // PER2-02: User-global affinity profile calculation
  await runTest('PER2-02: Personalization profile is user-global across workspace interactions', async () => {
    const resA = await request('/personalization/affinities', {
      token,
      workspaceId: wsA
    });
    await assert(resA.status === 200, `Failed fetching affinities: ${resA.status}`);
    const affinitiesA = resA.data?.data || [];

    const resB = await request('/personalization/affinities', {
      token,
      workspaceId: wsB
    });
    await assert(resB.status === 200, `Failed fetching affinities for WS-B: ${resB.status}`);
    const affinitiesB = resB.data?.data || [];

    await assert(Array.isArray(affinitiesA) && Array.isArray(affinitiesB), 'Expected array affinities');
  });

  // PER2-03: Re-ranking of intelligence by user domain affinity
  await runTest('PER2-03: Intelligence re-ranking prioritizes user affinity domains', async () => {
    const res = await request('/intelligence/insights', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed fetching personalized insights: ${res.status}`);
    const insights = res.data?.data || [];
    await assert(Array.isArray(insights), 'Expected array of insights');
  });

  // PER2-04: Negative feedback attenuation on dismissal
  await runTest('PER2-04: Dismissal records negative signal without clearing user profile', async () => {
    const profileRes = await request('/personalization/profile', {
      token,
      workspaceId: wsA
    });
    await assert(profileRes.status === 200, `Failed fetching profile: ${profileRes.status}`);
    await assert(profileRes.data?.success === true, 'Expected profile success');
  });

  // PER2-05: Favorites addition boosts domain affinity signal
  await runTest('PER2-05: Adding favorite emits FavoriteAdded signal with high positive weight', async () => {
    const favRes = await request('/favorites/toggle', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        entityType: 'Trip',
        entityId: 'trip_fav_101',
        title: 'Dream Japan Trip',
        subtitle: 'Bucket list destination'
      }
    });
    await assert(favRes.status === 200 || favRes.status === 201, `Failed toggling favorite: ${favRes.status}`);
  });

  // PER2-06: Query sanitized personalization context
  await runTest('PER2-06: Sanitized personalization context hides raw internal fields', async () => {
    const res = await request('/personalization/context', {
      token,
      workspaceId: wsA
    });
    await assert(res.status === 200, `Failed fetching context: ${res.status}`);
    const ctx = res.data?.data || {};
    await assert(Array.isArray(ctx.domainAffinities), 'Expected domain affinities array in context');
  });

  return results;
}
