import { request, assert, TestResult } from '../utils';

export async function runFormsAndValidationTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Forms Validation & Delete Safety';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_forms_test';

  // 1. Trip Form Validation
  await runTest('FORM-01: Trip creation with complete valid payload succeeds', async () => {
    const res = await request('/travel/trip', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        title: 'Alpine Expedition',
        description: 'Hiking in the Swiss Alps',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 5).toISOString(),
        status: 'Planning',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201 on create trip, got ${res.status}`);
    const trip = res.data?.data;
    await assert(!!trip?._id, 'Expected created trip to have _id');

    // Clean up
    if (trip?._id) {
      await request(`/travel/trip/${trip._id}`, { method: 'DELETE', token, workspaceId: ws });
    }
  });

  // 2. Vehicle Form Validation
  await runTest('FORM-02: Vehicle creation with valid registration and brand succeeds', async () => {
    const res = await request('/vehicle', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Daily Driver',
        brand: 'Tesla',
        model: 'Model Y',
        registrationNumber: 'EV-FORM-001',
        vehicleType: 'Car',
        fuelType: 'Electric',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201, got ${res.status}`);
    const v = res.data?.data;
    await assert(!!v?._id, 'Expected vehicle to have _id');

    // Clean up
    if (v?._id) {
      await request(`/vehicle/${v._id}`, { method: 'DELETE', token, workspaceId: ws });
    }
  });

  // 3. Person Form Validation
  await runTest('FORM-03: Person creation with firstName and lastName succeeds', async () => {
    const res = await request('/personal/person', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        firstName: 'Ada',
        lastName: 'Lovelace',
        relationship: 'Mentor',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201, got ${res.status}`);
    const p = res.data?.data;
    await assert(!!p?._id, 'Expected person to have _id');

    // Clean up
    if (p?._id) {
      await request(`/personal/person/${p._id}`, { method: 'DELETE', token, workspaceId: ws });
    }
  });

  // 4. Memory Form Validation
  await runTest('FORM-04: Memory creation with title and visibility succeeds', async () => {
    const res = await request('/memories/memory', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        title: 'Graduation Day',
        description: 'Completed MSc with honors',
        date: new Date().toISOString(),
        visibility: 'Private',
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201, got ${res.status}`);
    const m = res.data?.data;
    await assert(!!m?._id, 'Expected memory to have _id');

    // Clean up
    if (m?._id) {
      await request(`/memories/memory/${m._id}`, { method: 'DELETE', token, workspaceId: ws });
    }
  });

  // 5. Food Form Validation
  await runTest('FORM-05: Food item creation with valid category and dietary flags succeeds', async () => {
    const res = await request('/food/item', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Truffle Mushroom Risotto',
        category: 'Restaurant',
        vegetarian: true,
        vegan: false,
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201, got ${res.status}`);
    const f = res.data?.data;
    await assert(!!f?._id, 'Expected food item to have _id');

    // Clean up
    if (f?._id) {
      await request(`/food/item/${f._id}`, { method: 'DELETE', token, workspaceId: ws });
    }
  });

  // 6. Media Form Validation
  await runTest('FORM-06: Media item creation with title and mediaType succeeds', async () => {
    const res = await request('/entertainment/media', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        title: 'Interstellar',
        mediaType: 'Movie',
        status: 'Completed',
        rating: 9.5,
      },
    });
    await assert(res.status === 201 || res.status === 200, `Expected 200/201, got ${res.status}`);
    const med = res.data?.data;
    await assert(!!med?._id, 'Expected media item to have _id');

    // Clean up
    if (med?._id) {
      await request(`/entertainment/media/${med._id}`, { method: 'DELETE', token, workspaceId: ws });
    }
  });

  // 7. Non-existent entity deletion returns 404
  await runTest('FORM-07: Deleting non-existent entity returns 404', async () => {
    const res = await request('/travel/trip/000000000000000000000000', {
      method: 'DELETE',
      token,
      workspaceId: ws,
    });
    await assert(res.status === 404 || res.status === 400, `Expected 404 or 400 on invalid ID delete, got ${res.status}`);
  });

  return results;
}
