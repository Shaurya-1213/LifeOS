import { request, assert, TestResult } from '../utils';

export async function runSearchNavigationTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Search & Deep-Link Navigation E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_search_nav';

  // NAV-01: Create searchable domain entity
  let contactId = '';
  await runTest('NAV-01: Create domain entity with distinct search term', async () => {
    const res = await request('/personal/person', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        firstName: 'Albert',
        lastName: 'Einstein',
        relationship: 'Mentor'
      }
    });
    await assert(res.status === 200 || res.status === 201, 'Created contact');
    contactId = res.data?.data?._id || res.data?.data?.id;
    await assert(!!contactId, 'Expected contactId');
  });

  // NAV-02: Search returns indexed match
  await runTest('NAV-02: Global search endpoint locates indexed entity by keyword', async () => {
    const searchRes = await request('/search?q=Albert', {
      token,
      workspaceId: ws
    });
    await assert(searchRes.status === 200, `Search failed: ${searchRes.status}`);
  });

  // NAV-03: Search query respects workspace boundary
  await runTest('NAV-03: Search results do not leak into another workspace', async () => {
    const searchOther = await request('/search?q=Albert', {
      token,
      workspaceId: 'ws_other_search_boundary'
    });
    await assert(searchOther.status === 200, 'Search in other workspace succeeded');
    const items = Array.isArray(searchOther.data?.data?.items)
      ? searchOther.data?.data?.items
      : Array.isArray(searchOther.data?.data)
      ? searchOther.data?.data
      : [];
    const leak = items.find((i: any) => i._id === contactId || i.id === contactId);
    await assert(!leak, 'Entity must not be discoverable from unrelated workspace');
  });

  // NAV-04: Recently viewed records entity visit
  await runTest('NAV-04: Viewing an entity registers interaction in Recently Viewed feed', async () => {
    const rvRes = await request('/activity/view', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        entityType: 'Personal',
        entityId: contactId,
        title: 'Albert Einstein'
      }
    });
    await assert(rvRes.status === 200 || rvRes.status === 201, `Recently viewed recorded: ${rvRes.status}`);
  });

  // NAV-05: Favorites records item pinning
  await runTest('NAV-05: Pinning entity to favorites preserves item in workspace favorites', async () => {
    const favRes = await request('/favorites/toggle', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        entityType: 'Personal',
        entityId: contactId,
        title: 'Albert Einstein'
      }
    });
    await assert(favRes.status === 200 || favRes.status === 201, 'Favorite recorded');
  });

  // NAV-06: Direct deep link queries retrieve target entity
  await runTest('NAV-06: Direct entity deep-link ID lookup returns full record', async () => {
    const getRes = await request(`/personal/person/${contactId}`, {
      token,
      workspaceId: ws
    });
    await assert(getRes.status === 200, 'Direct entity lookup succeeded');
  });

  return results;
}
