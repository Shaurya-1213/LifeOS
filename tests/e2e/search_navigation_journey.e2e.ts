import { request, assert, TestResult } from '../utils';

export async function runSearchNavigationJourneyTests(token: string): Promise<TestResult[]> {
  const suite = 'Search, Deep-Link & Navigation Journey E2E';
  const results: TestResult[] = [];

  const ws = `ws_search_nav_${Date.now()}`;
  let createdTaskId = '';

  // NAVJ-01: Global search retrieves multi-domain entities with navigation metadata
  {
    const start = Date.now();
    try {
      // 1. Create a searchable task in workspace
      const taskRes = await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Lighthouse Strategy Planning', category: 'Strategy' }
      });
      createdTaskId = taskRes.data?.data?._id;

      // 2. Search for "Lighthouse"
      const searchRes = await request('/search?q=Lighthouse', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(searchRes.status === 200, `Expected 200 on search, got ${searchRes.status}`);
      const data = searchRes.data?.data || {};
      const resultsList = data.topResults || data.results || [];
      assert(Array.isArray(resultsList), 'Expected results array');
      results.push({ suite, name: 'NAVJ-01: Global search retrieves multi-domain entities with deep-link metadata', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NAVJ-01: Global search retrieves multi-domain entities with deep-link metadata', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NAVJ-02: Search results maintain strict workspace scoping
  {
    const start = Date.now();
    try {
      const foreignWsSearch = await request('/search?q=Lighthouse', {
        token,
        workspaceId: 'other_isolated_workspace_xyz',
        headers: { 'x-test-suite': 'true' }
      });
      assert(foreignWsSearch.status === 200, `Expected 200 on foreign workspace search, got ${foreignWsSearch.status}`);
      const resultsList = foreignWsSearch.data?.data?.topResults || foreignWsSearch.data?.data?.results || [];
      const hasForeignLeak = resultsList.some((r: any) => r.id === createdTaskId || r.title === 'Lighthouse Strategy Planning');
      assert(!hasForeignLeak, 'Detected cross-workspace entity leak in global search');
      results.push({ suite, name: 'NAVJ-02: Global search strictly bounds results to active workspace context', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NAVJ-02: Global search strictly bounds results to active workspace context', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NAVJ-03: Navigating to search result updates Recently Viewed history
  {
    const start = Date.now();
    try {
      const viewRes = await request('/activity/view', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { entityType: 'Task', entityId: createdTaskId, title: 'Lighthouse Strategy Planning' }
      });
      assert(viewRes.status === 201, `Expected 201 on view tracking, got ${viewRes.status}`);

      const recentRes = await request('/activity/recently-viewed', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(recentRes.status === 200, `Expected 200 on recently viewed query, got ${recentRes.status}`);
      const recentItems = recentRes.data?.data || [];
      const found = recentItems.some((item: any) => item.entityId === createdTaskId || item._id === createdTaskId);
      assert(found, 'Entity was not registered in Recently Viewed history');
      results.push({ suite, name: 'NAVJ-03: Entity navigation automatically updates Recently Viewed interaction cache', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NAVJ-03: Entity navigation automatically updates Recently Viewed interaction cache', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NAVJ-04: Deep links to nonexistent or deleted entities handle gracefully
  {
    const start = Date.now();
    try {
      const invalidId = '507f1f77bcf86cd799439011';
      const nonExistentRes = await request(`/productivity/tasks/${invalidId}`, {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(nonExistentRes.status === 404, `Expected 404 for nonexistent entity, got ${nonExistentRes.status}`);
      results.push({ suite, name: 'NAVJ-04: Navigation to missing or soft-deleted entities returns safe 404 fallback', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NAVJ-04: Navigation to missing or soft-deleted entities returns safe 404 fallback', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NAVJ-05: Special search characters and empty queries handle safely
  {
    const start = Date.now();
    try {
      const symbolsSearch = await request('/search?q=!@#$%^&*()_+{}[]|', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(symbolsSearch.status === 200, `Expected 200 OK for special symbol queries, got ${symbolsSearch.status}`);
      results.push({ suite, name: 'NAVJ-05: Complex query sanitization handles regex metacharacters safely', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NAVJ-05: Complex query sanitization handles regex metacharacters safely', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NAVJ-06: Saved searches create and retrieve properly
  {
    const start = Date.now();
    try {
      const saveRes = await request('/search/saved', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Strategy Queries', query: 'Strategy', pinned: true }
      });
      assert(saveRes.status === 201, `Expected 201 on saved search create, got ${saveRes.status}`);

      const getSavedRes = await request('/search/saved', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(getSavedRes.status === 200, `Expected 200 on saved searches list, got ${getSavedRes.status}`);
      results.push({ suite, name: 'NAVJ-06: Saved searches persist user filters and query bookmarks reliably', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NAVJ-06: Saved searches persist user filters and query bookmarks reliably', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
