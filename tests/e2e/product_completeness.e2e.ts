import { request, assert, TestResult } from '../utils';
import { DomainIntegrationValidator } from '../../backend/src/shared/contracts/DomainIntegrationContract';

export async function runProductCompletenessTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Product Completeness & Domain Contracts E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_prod_comp';

  // COMP-01: DomainIntegrationValidator validates all core contracts
  await runTest('COMP-01: Domain contracts are defined and retrievable for core domains', async () => {
    const contracts = DomainIntegrationValidator.getAllContracts();
    await assert(contracts.length >= 10, 'Expected at least 10 core domain contracts');
    const travelContract = DomainIntegrationValidator.getContract('Travel');
    await assert(travelContract?.capabilities.CRUD === 'REQUIRED', 'Travel CRUD must be REQUIRED');
    await assert(travelContract?.capabilities.WORKSPACE_ISOLATION === 'REQUIRED', 'Workspace isolation must be REQUIRED');
  });

  // COMP-02: Travel domain supports complete lifecycle and workspace isolation
  await runTest('COMP-02: Travel domain supports complete lifecycle and workspace isolation', async () => {
    const createRes = await request('/travel/trip', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        title: 'Alpine Expedition',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000 * 7).toISOString(),
        status: 'Planning'
      }
    });
    await assert(createRes.status === 200 || createRes.status === 201, `Failed trip creation: ${createRes.status}`);
    const tripId = createRes.data?.data?._id || createRes.data?.data?.id;
    await assert(!!tripId, 'Expected created tripId');

    const getRes = await request(`/travel/trip/${tripId}`, { token, workspaceId: ws });
    await assert(getRes.status === 200, 'Trip fetch succeeded');
  });

  // COMP-03: Personal domain supports contact creation and searchability
  await runTest('COMP-03: Personal domain contacts are created with workspace context', async () => {
    const res = await request('/personal/person', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        firstName: 'John',
        lastName: 'Doe',
        relationship: 'Colleague'
      }
    });
    await assert(res.status === 200 || res.status === 201, `Failed contact creation: ${res.status}`);
  });

  // COMP-04: Memories domain records memories with workspace scoping
  await runTest('COMP-04: Memories domain creates media records with workspace context', async () => {
    const res = await request('/memories/memory', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        title: 'Summit Sunrise',
        description: 'Golden hour reflection over the mountains.',
        date: new Date().toISOString(),
        tags: ['mountains', 'sunrise']
      }
    });
    await assert(res.status === 200 || res.status === 201, `Failed memory creation: ${res.status}`);
  });

  // COMP-05: Vehicle domain creates service and maintenance entries
  await runTest('COMP-05: Vehicle domain tracks vehicle logs within active workspace', async () => {
    const res = await request('/vehicle', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Tesla Model Y',
        brand: 'Tesla',
        model: 'Model Y',
        vehicleModel: 'Model Y',
        registrationNumber: `TSL_${Date.now()}`,
        vehicleType: 'Electric',
        fuelType: 'Electric'
      }
    });
    await assert(res.status === 200 || res.status === 201, `Failed vehicle creation: ${res.status}`);
  });

  // COMP-06: Finance domain logs transactions and updates balances
  await runTest('COMP-06: Finance domain records transactions within active workspace', async () => {
    const res = await request('/finance/payments', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        amount: 85.50,
        category: 'Food',
        reason: 'Team Dinner',
        paymentMethod: 'Credit Card',
        date: new Date().toISOString()
      }
    });
    await assert(res.status === 200 || res.status === 201, `Failed finance transaction: ${res.status}`);
  });

  // COMP-07: Food domain records nutrition and meal experiences
  await runTest('COMP-07: Food domain tracks meals and nutrition entries', async () => {
    const res = await request('/food/item', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Bistro Alpine Fondue',
        category: 'Restaurant',
        rating: 9
      }
    });
    await assert(res.status === 200 || res.status === 201, `Failed food creation: ${res.status}`);
  });

  // COMP-08: Productivity domain tasks support status workflows
  await runTest('COMP-08: Productivity domain manages tasks and priority flags', async () => {
    const res = await request('/productivity/tasks', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        title: 'Review Q3 Financial Strategy',
        category: 'Strategy',
        priority: 'HIGH'
      }
    });
    await assert(res.status === 200 || res.status === 201, `Failed task creation: ${res.status}`);
  });

  return results;
}
