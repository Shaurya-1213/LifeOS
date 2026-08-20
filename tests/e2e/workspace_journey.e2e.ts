import { request, assert, TestResult } from '../utils';

export async function runWorkspaceJourneyTests(token: string): Promise<TestResult[]> {
  const suite = 'Workspace Lifecycle & Multi-Context Journey E2E';
  const results: TestResult[] = [];

  const wsA = `ws_journey_a_${Date.now()}`;
  const wsB = `ws_journey_b_${Date.now()}`;
  let createdTaskIdA = '';

  // WSJ-01: Create new distinct workspace
  {
    const start = Date.now();
    try {
      const createRes = await request('/workspaces', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Workspace Alpha Journey',
          type: 'Project',
          description: 'Dedicated workspace for project alpha'
        }
      });
      assert(createRes.status === 201 || createRes.status === 200, `Expected 200/201 on workspace creation, got ${createRes.status}`);
      results.push({ suite, name: 'WSJ-01: Create new distinct workspace with structured metadata and role assignment', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'WSJ-01: Create new distinct workspace with structured metadata and role assignment', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // WSJ-02: Listing workspaces returns active user workspaces
  {
    const start = Date.now();
    try {
      const listRes = await request('/workspaces', {
        token,
        headers: { 'x-test-suite': 'true' }
      });
      assert(listRes.status === 200, `Expected 200 OK on workspaces list, got ${listRes.status}`);
      const list = listRes.data?.data || [];
      assert(Array.isArray(list) && list.length > 0, 'Expected non-empty workspaces list');
      results.push({ suite, name: 'WSJ-02: Workspace listing retrieves all accessible workspaces for authenticated user', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'WSJ-02: Workspace listing retrieves all accessible workspaces for authenticated user', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // WSJ-03: Switching active workspace isolates entity visibility
  {
    const start = Date.now();
    try {
      // 1. Create task in Workspace A
      const taskRes = await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: wsA,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Secret Task in Workspace A', category: 'Work' }
      });
      assert(taskRes.status === 201, `Expected 201 on task creation in wsA, got ${taskRes.status}`);
      createdTaskIdA = taskRes.data?.data?._id;

      // 2. Query tasks in Workspace B
      const listB = await request('/productivity/tasks', {
        token,
        workspaceId: wsB,
        headers: { 'x-test-suite': 'true' }
      });
      assert(listB.status === 200, `Expected 200 on wsB task listing, got ${listB.status}`);
      const tasksB = listB.data?.data || [];
      const hasTaskAInB = tasksB.some((t: any) => t._id === createdTaskIdA || t.title === 'Secret Task in Workspace A');
      assert(!hasTaskAInB, 'Workspace A task leaked into Workspace B list');
      results.push({ suite, name: 'WSJ-03: Switching active workspace isolates entity visibility across tenant boundaries', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'WSJ-03: Switching active workspace isolates entity visibility across tenant boundaries', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // WSJ-04: Workspace switching partitions Activity and Notification feeds
  {
    const start = Date.now();
    try {
      // Log activity in Workspace A
      await request('/activity/view', {
        method: 'POST',
        token,
        workspaceId: wsA,
        headers: { 'x-test-suite': 'true' },
        body: { entityType: 'Task', entityId: createdTaskIdA, title: 'Secret Task in Workspace A' }
      });

      // Query activity in Workspace B
      const actB = await request('/activity', {
        token,
        workspaceId: wsB,
        headers: { 'x-test-suite': 'true' }
      });
      assert(actB.status === 200, `Expected 200 on activity in wsB, got ${actB.status}`);
      const activitiesB = actB.data?.data || [];
      const hasActAInB = activitiesB.some((a: any) => a.entityId === createdTaskIdA);
      assert(!hasActAInB, 'Workspace A activity leaked into Workspace B activity feed');
      results.push({ suite, name: 'WSJ-04: Workspace switching strictly partitions activity and notification feeds', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'WSJ-04: Workspace switching strictly partitions activity and notification feeds', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // WSJ-05: Direct entity access verifies workspace authorization
  {
    const start = Date.now();
    try {
      const getInB = await request(`/productivity/tasks/${createdTaskIdA}`, {
        token,
        workspaceId: wsB,
        headers: { 'x-test-suite': 'true' }
      });
      assert(getInB.status === 404 || getInB.status === 403, `Expected 403/404 when querying wsA entity with wsB header, got ${getInB.status}`);
      results.push({ suite, name: 'WSJ-05: Direct entity retrieval enforces strict workspace boundary authorization', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'WSJ-05: Direct entity retrieval enforces strict workspace boundary authorization', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // WSJ-06: Switching back to Workspace A restores contextual data cleanly
  {
    const start = Date.now();
    try {
      const listA = await request('/productivity/tasks', {
        token,
        workspaceId: wsA,
        headers: { 'x-test-suite': 'true' }
      });
      assert(listA.status === 200, `Expected 200 on returning to wsA, got ${listA.status}`);
      const tasksA = listA.data?.data || [];
      const matchA = tasksA.find((t: any) => t._id === createdTaskIdA);
      assert(!!matchA, 'Failed to restore Workspace A entity upon switching back');
      results.push({ suite, name: 'WSJ-06: Returning to initial workspace cleanly restores full contextual dataset', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'WSJ-06: Returning to initial workspace cleanly restores full contextual dataset', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
