import { request, assert, TestResult } from '../utils';

export async function runWorkspaceSwitchingTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Workspace Switching & Multi-Context LifeCycle';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const wsPersonal = 'ws_personal_switching';
  const wsWork = 'ws_work_switching';

  let personalMemoryId = '';
  let workMemoryId = '';

  // 1. Create memory in Personal Workspace
  await runTest('SW-01: Create memory in Personal Workspace', async () => {
    const res = await request('/memories/memory', {
      method: 'POST',
      token,
      workspaceId: wsPersonal,
      body: {
        title: 'Personal Family Picnic',
        description: 'Sunny afternoon in the garden',
        date: new Date().toISOString(),
        visibility: 'Private',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201 on create memory, got ${res.status}`);
    personalMemoryId = res.data?.data?._id;
    await assert(!!personalMemoryId, 'Expected memory to have _id');
  });

  // 2. Create memory in Work Workspace
  await runTest('SW-02: Create memory in Work Workspace', async () => {
    const res = await request('/memories/memory', {
      method: 'POST',
      token,
      workspaceId: wsWork,
      body: {
        title: 'Annual Enterprise Tech Summit Keynote',
        description: 'Delivered presentation on LifeOS architecture',
        date: new Date().toISOString(),
        visibility: 'Public',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201 on create memory, got ${res.status}`);
    workMemoryId = res.data?.data?._id;
    await assert(!!workMemoryId, 'Expected memory to have _id');
  });

  // 3. Switch context to Personal Workspace and verify memory list contains only personal memory
  await runTest('SW-03: Active context Personal Workspace filters memory list to personal memories only', async () => {
    const res = await request('/memories/memory', {
      token,
      workspaceId: wsPersonal,
    });
    await assert(res.status === 200, `Expected 200, got ${res.status}`);
    const items = res.data?.data || [];
    const hasPersonal = items.some((m: any) => m._id === personalMemoryId);
    const hasWork = items.some((m: any) => m._id === workMemoryId);
    await assert(hasPersonal, 'Personal memory must be present when switched to Personal Workspace');
    await assert(!hasWork, 'Work memory must NOT be present when switched to Personal Workspace');
  });

  // 4. Switch context to Work Workspace and verify memory list contains only work memory
  await runTest('SW-04: Active context Work Workspace filters memory list to work memories only', async () => {
    const res = await request('/memories/memory', {
      token,
      workspaceId: wsWork,
    });
    await assert(res.status === 200, `Expected 200, got ${res.status}`);
    const items = res.data?.data || [];
    const hasPersonal = items.some((m: any) => m._id === personalMemoryId);
    const hasWork = items.some((m: any) => m._id === workMemoryId);
    await assert(hasWork, 'Work memory must be present when switched to Work Workspace');
    await assert(!hasPersonal, 'Personal memory must NOT be present when switched to Work Workspace');
  });

  // 5. Vehicle domain switching test
  let personalVehicleId = '';
  await runTest('SW-05: Vehicle domain created in Personal Workspace is scoped to Personal Workspace', async () => {
    const res = await request('/vehicle', {
      method: 'POST',
      token,
      workspaceId: wsPersonal,
      body: {
        name: 'Daily Commuter',
        brand: 'Honda',
        model: 'Civic Hybrid',
        registrationNumber: 'PERS-9988',
        vehicleType: 'Car',
        fuelType: 'Petrol',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201 on create vehicle, got ${res.status}`);
    personalVehicleId = res.data?.data?._id;
    await assert(!!personalVehicleId, 'Expected vehicle to have _id');
  });

  // 6. Verify vehicle absent from Work Workspace
  await runTest('SW-06: Personal vehicle absent when queried from Work Workspace', async () => {
    const res = await request('/vehicle', {
      token,
      workspaceId: wsWork,
    });
    await assert(res.status === 200, `Expected 200, got ${res.status}`);
    const vehicles = res.data?.data || [];
    const found = vehicles.find((v: any) => v._id === personalVehicleId || v.registrationNumber === 'PERS-9988');
    await assert(!found, 'Personal vehicle must not be listed in Work Workspace');
  });

  // Clean up
  if (personalMemoryId) {
    await request(`/memories/memory/${personalMemoryId}`, {
      method: 'DELETE',
      token,
      workspaceId: wsPersonal,
    });
  }
  if (workMemoryId) {
    await request(`/memories/memory/${workMemoryId}`, {
      method: 'DELETE',
      token,
      workspaceId: wsWork,
    });
  }
  if (personalVehicleId) {
    await request(`/vehicle/${personalVehicleId}`, {
      method: 'DELETE',
      token,
      workspaceId: wsPersonal,
    });
  }

  return results;
}
