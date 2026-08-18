import { request, assert, TestResult } from '../utils';

export async function runDataIntegrityTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Data Integrity & Security Isolation';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  // 1. Unauthenticated requests to domain endpoints must return 401
  await runTest('INT-01: Unauthenticated request to protected endpoint returns 401 (No user fallback)', async () => {
    const res = await request('/travel/trip');
    await assert(res.status === 401, `Expected 401 Unauthorized for missing token, got ${res.status}`);
  });

  // 2. Unauthenticated request to memories returns 401
  await runTest('INT-02: Unauthenticated request to memories returns 401', async () => {
    const res = await request('/memories/memory');
    await assert(res.status === 401, `Expected 401 for memories without token, got ${res.status}`);
  });

  // 3. Create entity in Workspace A and verify it exists in Workspace A
  let wsA_TripId = '';
  await runTest('INT-03: Create entity with explicit Workspace A header', async () => {
    const res = await request('/travel/trip', {
      method: 'POST',
      token,
      workspaceId: 'ws_alpha_integrity',
      body: {
        title: 'Kyoto Autumn Journey',
        description: 'Testing workspace isolation and integrity',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 5).toISOString(),
        status: 'Planning',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201 on create trip, got ${res.status}`);
    const trip = res.data?.data;
    await assert(!!trip?._id, 'Expected created trip to have _id');
    wsA_TripId = trip._id;
  });

  // 4. Cross-workspace read isolation: Reading from Workspace B must not return Workspace A entity
  await runTest('INT-04: Cross-workspace read isolation (WS-B cannot see WS-A entity in list)', async () => {
    const res = await request('/travel/trip', {
      token,
      workspaceId: 'ws_beta_integrity',
    });
    await assert(res.status === 200, `Expected 200 on get trips, got ${res.status}`);
    const trips = res.data?.data || [];
    const found = trips.find((t: any) => t._id === wsA_TripId || t.title === 'Kyoto Autumn Journey');
    await assert(!found, 'Workspace B should NOT see Workspace A entity in list queries');
  });

  // 5. Cross-workspace direct GET isolation: Requesting WS-A entity with WS-B header must return 403 or 404
  await runTest('INT-05: Cross-workspace direct getById rejection (WS-B cannot fetch WS-A entity by ID)', async () => {
    const res = await request(`/travel/trip/${wsA_TripId}`, {
      token,
      workspaceId: 'ws_beta_integrity',
    });
    await assert(res.status === 403 || res.status === 404, `Expected 403 or 404 on cross-workspace fetch, got ${res.status}`);
  });

  // 6. Cross-workspace mutation rejection: Updating WS-A entity with WS-B header must be rejected
  await runTest('INT-06: Cross-workspace update mutation rejected (WS-B cannot mutate WS-A entity)', async () => {
    const res = await request(`/travel/trip/${wsA_TripId}`, {
      method: 'PUT',
      token,
      workspaceId: 'ws_beta_integrity',
      body: {
        title: 'Tampered by Workspace B',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 5).toISOString(),
        status: 'Planning',
      },
    });
    await assert(res.status === 403 || res.status === 404, `Expected 403 or 404 on cross-workspace update, got ${res.status}`);
  });

  // 7. Cross-workspace deletion rejection: Deleting WS-A entity with WS-B header must be rejected
  await runTest('INT-07: Cross-workspace delete rejected (WS-B cannot delete WS-A entity)', async () => {
    const res = await request(`/travel/trip/${wsA_TripId}`, {
      method: 'DELETE',
      token,
      workspaceId: 'ws_beta_integrity',
    });
    await assert(res.status === 403 || res.status === 404, `Expected 403 or 404 on cross-workspace delete, got ${res.status}`);
  });

  // 8. Legitimate deletion in Workspace A succeeds
  await runTest('INT-08: Authorized delete within owning Workspace A succeeds', async () => {
    const res = await request(`/travel/trip/${wsA_TripId}`, {
      method: 'DELETE',
      token,
      workspaceId: 'ws_alpha_integrity',
    });
    await assert(res.status === 200 || res.status === 204, `Expected 200/204 on delete, got ${res.status}`);
  });

  // 9. Personal domain integrity and workspace scoping
  let wsA_PersonId = '';
  await runTest('INT-09: Personal domain person creation with workspace isolation', async () => {
    const res = await request('/personal/person', {
      method: 'POST',
      token,
      workspaceId: 'ws_alpha_integrity',
      body: {
        firstName: 'Alexander',
        lastName: 'Hamilton',
        relationship: 'Colleague',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201 on create person, got ${res.status}`);
    wsA_PersonId = res.data?.data?._id;
    await assert(!!wsA_PersonId, 'Expected person to have _id');
  });

  // 10. Verify person invisible from WS-B
  await runTest('INT-10: Person invisible from distinct workspace WS-B', async () => {
    const res = await request('/personal/person', {
      token,
      workspaceId: 'ws_beta_integrity',
    });
    await assert(res.status === 200, `Expected 200 on get persons, got ${res.status}`);
    const persons = res.data?.data || [];
    const found = persons.find((p: any) => p._id === wsA_PersonId || p.firstName === 'Alexander');
    await assert(!found, 'Workspace B should NOT see person created in Workspace A');
  });

  // Clean up
  if (wsA_PersonId) {
    await request(`/personal/person/${wsA_PersonId}`, {
      method: 'DELETE',
      token,
      workspaceId: 'ws_alpha_integrity',
    });
  }

  return results;
}
