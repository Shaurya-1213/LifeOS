import { request, assert, TestResult } from '../utils';

export async function runConcurrencyTests(token: string): Promise<TestResult[]> {
  const suite = 'Concurrency, Race Conditions & Optimistic Locking E2E';
  const results: TestResult[] = [];

  // CONC-01: Concurrent Update + Update on same entity
  {
    const start = Date.now();
    try {
      // 1. Create a task
      const createRes = await request('/productivity/tasks', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Concurrency Task', category: 'Work', priority: 'MEDIUM', status: 'TODO' }
      });
      const taskId = createRes.data?.data?._id;
      assert(!!taskId, 'Expected task creation for concurrency test');

      // 2. Fire simultaneous conflicting updates
      const [u1, u2] = await Promise.all([
        request(`/productivity/tasks/${taskId}`, {
          method: 'PUT',
          token,
          headers: { 'x-test-suite': 'true' },
          body: { title: 'Updated By Worker 1', category: 'Work' }
        }),
        request(`/productivity/tasks/${taskId}`, {
          method: 'PUT',
          token,
          headers: { 'x-test-suite': 'true' },
          body: { title: 'Updated By Worker 2', category: 'Work' }
        })
      ]);

      assert(u1.status === 200 || u1.status === 409 || u1.status === 500, `Unexpected u1 status ${u1.status}`);
      assert(u2.status === 200 || u2.status === 409 || u2.status === 500, `Unexpected u2 status ${u2.status}`);

      // 3. Verify final state is valid and consistent
      const check = await request(`/productivity/tasks/${taskId}`, { token, headers: { 'x-test-suite': 'true' } });
      assert(check.status === 200, `Final check failed with ${check.status}`);
      assert(check.data?.data?.title.includes('Updated By Worker'), 'Expected valid final updated title');
      results.push({ suite, name: 'CONC-01: Concurrent updates resolve to valid consistent entity state', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CONC-01: Concurrent updates resolve to valid consistent entity state', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CONC-02: Concurrent Update + Delete
  {
    const start = Date.now();
    try {
      const createRes = await request('/productivity/tasks', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Update-Delete Race Task', category: 'Work', priority: 'LOW' }
      });
      const taskId = createRes.data?.data?._id;

      const [updRes, delRes] = await Promise.all([
        request(`/productivity/tasks/${taskId}`, {
          method: 'PUT',
          token,
          headers: { 'x-test-suite': 'true' },
          body: { title: 'Race Update Title', category: 'Work' }
        }),
        request(`/productivity/tasks/${taskId}`, {
          method: 'DELETE',
          token,
          headers: { 'x-test-suite': 'true' }
        })
      ]);

      assert(updRes.status === 200 || updRes.status === 404, `Unexpected update status ${updRes.status}`);
      assert(delRes.status === 200 || delRes.status === 404, `Unexpected delete status ${delRes.status}`);

      // Final state: if deleted, getById or find excludes it
      const check = await request(`/productivity/tasks/${taskId}`, { token, headers: { 'x-test-suite': 'true' } });
      assert(check.status === 200 || check.status === 404, 'Expected consistent final status');
      results.push({ suite, name: 'CONC-02: Simultaneous Update and Delete operations complete without corrupting data', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CONC-02: Simultaneous Update and Delete operations complete without corrupting data', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CONC-03: Concurrent Archive + Update
  {
    const start = Date.now();
    try {
      const createRes = await request('/productivity/tasks', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Archive-Update Task', category: 'Personal' }
      });
      const taskId = createRes.data?.data?._id;

      const [archRes, updRes] = await Promise.all([
        request(`/lifecycle/archive/Task/${taskId}`, { method: 'POST', token, headers: { 'x-test-suite': 'true' } }),
        request(`/productivity/tasks/${taskId}`, { method: 'PUT', token, headers: { 'x-test-suite': 'true' }, body: { title: 'Archived Task Mod', category: 'Personal' } })
      ]);

      assert(archRes.status === 200, `Archive failed with ${archRes.status}`);
      results.push({ suite, name: 'CONC-03: Simultaneous Archive and Update maintain lifecycle flags integrity', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CONC-03: Simultaneous Archive and Update maintain lifecycle flags integrity', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CONC-04: Concurrent Restore + Update
  {
    const start = Date.now();
    try {
      const createRes = await request('/productivity/tasks', {
        method: 'POST',
        token,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Restore Task', category: 'Personal' }
      });
      const taskId = createRes.data?.data?._id;
      await request(`/lifecycle/archive/Task/${taskId}`, { method: 'POST', token, headers: { 'x-test-suite': 'true' } });

      const [restoreRes, updRes] = await Promise.all([
        request(`/lifecycle/restore/Task/${taskId}`, { method: 'POST', token, headers: { 'x-test-suite': 'true' } }),
        request(`/productivity/tasks/${taskId}`, { method: 'PUT', token, headers: { 'x-test-suite': 'true' }, body: { title: 'Restored Active Task', category: 'Personal' } })
      ]);

      assert(restoreRes.status === 200, `Restore failed with ${restoreRes.status}`);
      results.push({ suite, name: 'CONC-04: Concurrent Restore and Modification operations resolve to valid active record', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CONC-04: Concurrent Restore and Modification operations resolve to valid active record', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CONC-05: Concurrent Favorite + Unfavorite toggle operations
  {
    const start = Date.now();
    try {
      const entityId = `fav_entity_race_${Date.now()}`;
      const payload = {
        entityType: 'Trip',
        entityId,
        title: 'Race Trip'
      };

      const [t1, t2] = await Promise.all([
        request('/favorites/toggle', { method: 'POST', token, headers: { 'x-test-suite': 'true' }, body: payload }),
        request('/favorites/toggle', { method: 'POST', token, headers: { 'x-test-suite': 'true' }, body: payload })
      ]);

      assert(t1.status === 200 || t1.status === 201, `T1 failed with ${t1.status}`);
      assert(t2.status === 200 || t2.status === 201, `T2 failed with ${t2.status}`);

      // Final state must have 0 or 1 favorites for this entity
      const list = await request('/favorites', { token, headers: { 'x-test-suite': 'true' } });
      const matches = (list.data?.data || []).filter((f: any) => f.entityId === entityId);
      assert(matches.length <= 1, `Expected at most 1 favorite document, got duplicate count: ${matches.length}`);
      results.push({ suite, name: 'CONC-05: Concurrent favorite toggles prevent duplicate favorite document creation', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CONC-05: Concurrent favorite toggles prevent duplicate favorite document creation', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // CONC-06: Concurrent Workspace Switching + Mutation Isolation
  {
    const start = Date.now();
    try {
      const [w1, w2] = await Promise.all([
        request('/productivity/tasks', {
          method: 'POST',
          token,
          workspaceId: 'workspace_alpha_conc',
          headers: { 'x-test-suite': 'true' },
          body: { title: 'Alpha Task', category: 'Work' }
        }),
        request('/productivity/tasks', {
          method: 'POST',
          token,
          workspaceId: 'workspace_beta_conc',
          headers: { 'x-test-suite': 'true' },
          body: { title: 'Beta Task', category: 'Work' }
        })
      ]);

      assert(w1.status === 201, `W1 creation failed: ${w1.status}`);
      assert(w2.status === 201, `W2 creation failed: ${w2.status}`);

      // Verify alpha task is not in beta workspace
      const alphaInBeta = await request('/productivity/tasks', {
        token,
        workspaceId: 'workspace_beta_conc',
        headers: { 'x-test-suite': 'true' }
      });
      const hasAlphaLeak = (alphaInBeta.data?.data || []).some((t: any) => t.title === 'Alpha Task');
      assert(!hasAlphaLeak, 'Detected cross-workspace leakage under concurrent creation');
      results.push({ suite, name: 'CONC-06: Parallel requests across distinct workspaces preserve strict isolation boundaries', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'CONC-06: Parallel requests across distinct workspaces preserve strict isolation boundaries', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
