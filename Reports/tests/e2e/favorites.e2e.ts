import { request, assert, TestResult } from '../utils';

export async function runFavoritesTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Favorites Management E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const wsA = 'ws_favorites_alpha';
  const wsB = 'ws_favorites_beta';

  let favoriteId = '';
  const testEntityId = '600000000000000000000099';

  // FAV-01: Toggle favorite ON
  await runTest('FAV-01: Add entity to favorites via POST /favorites/toggle', async () => {
    const res = await request('/favorites/toggle', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        entityType: 'Memory',
        entityId: testEntityId,
        title: 'Golden Sunset at Bali Beach',
        subtitle: 'Summer holiday memory',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Failed toggling favorite: ${res.status}`);
    await assert(res.data?.data?.isFavorite === true, 'Expected isFavorite to be true');
    favoriteId = res.data?.data?.favorite?._id;
  });

  // FAV-02: Query favorites list for workspace A
  await runTest('FAV-02: Retrieve favorites list scoped to active workspace', async () => {
    const res = await request('/favorites', {
      token,
      workspaceId: wsA,
    });
    await assert(res.status === 200, `Failed fetching favorites: ${res.status}`);
    const items = res.data?.data || [];
    const found = items.find((f: any) => f.entityId === testEntityId);
    await assert(!!found, 'Expected favorited memory in workspace A favorites list');
  });

  // FAV-03: Workspace isolation for favorites
  await runTest('FAV-03: Favorites strictly isolated between workspaces', async () => {
    const res = await request('/favorites', {
      token,
      workspaceId: wsB,
    });
    await assert(res.status === 200, `Failed fetching favorites for WS-B: ${res.status}`);
    const items = res.data?.data || [];
    const found = items.find((f: any) => f.entityId === testEntityId);
    await assert(!found, 'Favorites from Workspace A must not appear in Workspace B');
  });

  // FAV-04: Toggle favorite OFF
  await runTest('FAV-04: Remove entity from favorites by toggling again', async () => {
    const res = await request('/favorites/toggle', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        entityType: 'Memory',
        entityId: testEntityId,
      },
    });
    await assert(res.status === 200, `Failed toggling favorite off: ${res.status}`);
    await assert(res.data?.data?.isFavorite === false, 'Expected isFavorite to be false after toggle off');
  });

  // FAV-05: Unauthenticated access blocked
  await runTest('FAV-05: Unauthenticated favorites access returns 401', async () => {
    const res = await request('/favorites');
    await assert(res.status === 401, `Expected 401 for missing token, got ${res.status}`);
  });

  return results;
}
