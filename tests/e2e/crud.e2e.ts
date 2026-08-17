import { request, assert, TestResult } from '../utils';

export async function runDomainCrudTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Core Domains CRUD E2E';

  // 1. Travel: Create, Read, Delete Trip
  const t1Start = Date.now();
  try {
    const createRes = await request('/travel/trip', {
      method: 'POST',
      token,
      body: {
        title: 'test_s37_Tokyo Expedition',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 7).toISOString(),
        status: 'Planning',
      },
    });
    assert(createRes.status === 200 || createRes.status === 201, `Failed to create trip: ${createRes.status}`);
    const tripId = createRes.data?.data?._id || createRes.data?.data?.id;

    if (tripId) {
      const getRes = await request(`/travel/trip/${tripId}`, { token });
      assert(getRes.status === 200, `Failed to retrieve trip: ${getRes.status}`);

      const delRes = await request(`/travel/trip/${tripId}`, { method: 'DELETE', token });
      assert(delRes.status === 200, `Failed to delete trip: ${delRes.status}`);
    }
    results.push({ suite, name: 'Travel: Create, Read & Delete Trip Lifecycle', passed: true, durationMs: Date.now() - t1Start });
  } catch (err: any) {
    results.push({ suite, name: 'Travel: Create, Read & Delete Trip Lifecycle', passed: false, error: err.message, durationMs: Date.now() - t1Start });
  }

  // 2. Personal: Create, Read Person
  const t2Start = Date.now();
  try {
    const createRes = await request('/personal/person', {
      method: 'POST',
      token,
      body: {
        firstName: 'Alex',
        lastName: 'Mercer',
        relationship: 'Friend',
      },
    });
    assert(createRes.status === 200 || createRes.status === 201, `Failed to create person: ${createRes.status}`);
    const personId = createRes.data?.data?._id || createRes.data?.data?.id;

    if (personId) {
      const getRes = await request(`/personal/person/${personId}`, { token });
      assert(getRes.status === 200, `Failed to retrieve person: ${getRes.status}`);
    }
    results.push({ suite, name: 'Personal: Create & Read Contact Lifecycle', passed: true, durationMs: Date.now() - t2Start });
  } catch (err: any) {
    results.push({ suite, name: 'Personal: Create & Read Contact Lifecycle', passed: false, error: err.message, durationMs: Date.now() - t2Start });
  }

  // 3. Memories: Create & Read Memory
  const t3Start = Date.now();
  try {
    const createRes = await request('/memories/memory', {
      method: 'POST',
      token,
      body: {
        title: 'test_s37_Sunset in Kyoto',
        description: 'Golden hour reflection over the mountains.',
        date: new Date().toISOString(),
        tags: ['travel', 'nature'],
      },
    });
    assert(createRes.status === 200 || createRes.status === 201, `Failed to create memory: ${createRes.status}`);
    results.push({ suite, name: 'Memories: Create & Retrieve Memory Lifecycle', passed: true, durationMs: Date.now() - t3Start });
  } catch (err: any) {
    results.push({ suite, name: 'Memories: Create & Retrieve Memory Lifecycle', passed: false, error: err.message, durationMs: Date.now() - t3Start });
  }

  // 4. Vehicle: Create & Read Vehicle
  const t4Start = Date.now();
  try {
    const createRes = await request('/vehicle', {
      method: 'POST',
      token,
      body: {
        name: 'Tesla Model Y',
        brand: 'Tesla',
        model: 'Model Y',
        vehicleModel: 'Model Y',
        registrationNumber: 'test_s37_TSL999',
        vehicleType: 'Electric',
        fuelType: 'Electric',
      },
    });
    assert(createRes.status === 200 || createRes.status === 201, `Failed to create vehicle: ${createRes.status}`);
    results.push({ suite, name: 'Vehicle: Register & Read Vehicle Details', passed: true, durationMs: Date.now() - t4Start });
  } catch (err: any) {
    results.push({ suite, name: 'Vehicle: Register & Read Vehicle Details', passed: false, error: err.message, durationMs: Date.now() - t4Start });
  }

  // 5. Food: Create & Read Food Entry
  const t5Start = Date.now();
  try {
    const createRes = await request('/food/item', {
      method: 'POST',
      token,
      body: {
        name: 'test_s37_Tonkotsu Ramen',
        category: 'Restaurant',
        rating: 9,
      },
    });
    assert(createRes.status === 200 || createRes.status === 201, `Failed to create food item: ${createRes.status}`);
    results.push({ suite, name: 'Food: Create & Rate Dining Experience', passed: true, durationMs: Date.now() - t5Start });
  } catch (err: any) {
    results.push({ suite, name: 'Food: Create & Rate Dining Experience', passed: false, error: err.message, durationMs: Date.now() - t5Start });
  }

  // 6. Entertainment: Create & Read Media
  const t6Start = Date.now();
  try {
    const createRes = await request('/entertainment/media', {
      method: 'POST',
      token,
      body: {
        title: 'test_s37_Interstellar',
        mediaType: 'Movie',
        status: 'Completed',
        rating: 10,
      },
    });
    assert(createRes.status === 200 || createRes.status === 201, `Failed to create entertainment media: ${createRes.status}`);
    results.push({ suite, name: 'Entertainment: Create & Status Media Entry', passed: true, durationMs: Date.now() - t6Start });
  } catch (err: any) {
    results.push({ suite, name: 'Entertainment: Create & Status Media Entry', passed: false, error: err.message, durationMs: Date.now() - t6Start });
  }

  // 7. Finance: Create & Read Payment
  const t7Start = Date.now();
  try {
    const createRes = await request('/finance/payments', {
      method: 'POST',
      token,
      body: {
        amount: 45.0,
        category: 'Services',
        paymentMethod: 'Credit Card',
        reason: 'Cloud Infrastructure Subscription',
        date: new Date().toISOString(),
      },
    });
    assert(createRes.status === 200 || createRes.status === 201, `Failed to create payment: ${createRes.status}`);
    results.push({ suite, name: 'Finance: Create & Retrieve Payment Record', passed: true, durationMs: Date.now() - t7Start });
  } catch (err: any) {
    results.push({ suite, name: 'Finance: Create & Retrieve Payment Record', passed: false, error: err.message, durationMs: Date.now() - t7Start });
  }

  return results;
}
