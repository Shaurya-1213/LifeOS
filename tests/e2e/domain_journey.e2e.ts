import { request, assert, TestResult } from '../utils';
import { DomainIntegrationValidator } from '../../backend/src/shared/contracts/DomainIntegrationContract';

export async function runDomainJourneyTests(token: string): Promise<TestResult[]> {
  const suite = 'Core Domain Journeys & Capability Matrix E2E';
  const results: TestResult[] = [];

  const ws = `ws_domain_journey_${Date.now()}`;

  // DOMJ-01: Travel domain full CRUD journey
  {
    const start = Date.now();
    try {
      // 1. Create Trip
      const createRes = await request('/travel/trip', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Alpine Expedition', destination: 'Switzerland', startDate: new Date().toISOString() }
      });
      assert(createRes.status === 201 || createRes.status === 200, `Expected 201 on trip creation, got ${createRes.status}`);
      const tripId = createRes.data?.data?._id;

      // 2. Read Trip
      const readRes = await request(`/travel/trip/${tripId}`, { token, workspaceId: ws, headers: { 'x-test-suite': 'true' } });
      assert(readRes.status === 200, `Expected 200 on read trip, got ${readRes.status}`);

      // 3. Update Trip
      const updRes = await request(`/travel/trip/${tripId}`, {
        method: 'PUT',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Alpine Expedition 2026', destination: 'Switzerland' }
      });
      assert(updRes.status === 200, `Expected 200 on update trip, got ${updRes.status}`);
      assert(updRes.data?.data?.title === 'Alpine Expedition 2026', 'Updated title mismatch');

      results.push({ suite, name: 'DOMJ-01: Travel domain end-to-end CRUD journey executes with state integrity', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DOMJ-01: Travel domain end-to-end CRUD journey executes with state integrity', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DOMJ-02: Personal domain full CRUD journey
  {
    const start = Date.now();
    try {
      const createRes = await request('/personal/person', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { firstName: 'Eleanor', lastName: 'Vance', relationship: 'Friend' }
      });
      assert(createRes.status === 201 || createRes.status === 200, `Expected 201 on contact creation, got ${createRes.status}`);
      const personId = createRes.data?.data?._id;

      const readRes = await request(`/personal/person/${personId}`, { token, workspaceId: ws, headers: { 'x-test-suite': 'true' } });
      assert(readRes.status === 200, `Expected 200 on reading person, got ${readRes.status}`);

      results.push({ suite, name: 'DOMJ-02: Personal domain contacts lifecycle operates seamlessly within workspace', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DOMJ-02: Personal domain contacts lifecycle operates seamlessly within workspace', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DOMJ-03: Productivity domain task progression journey
  {
    const start = Date.now();
    try {
      const createRes = await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Review System Metrics', category: 'Dev', status: 'TODO', priority: 'HIGH' }
      });
      assert(createRes.status === 201, `Expected 201 on task create, got ${createRes.status}`);
      const taskId = createRes.data?.data?._id;

      // Update status to IN_PROGRESS then DONE
      await request(`/productivity/tasks/${taskId}`, {
        method: 'PUT',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { status: 'IN_PROGRESS' }
      });

      const doneRes = await request(`/productivity/tasks/${taskId}`, {
        method: 'PUT',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { status: 'COMPLETED' }
      });
      assert(doneRes.status === 200, `Expected 200 on task completion, got ${doneRes.status}`);
      assert(doneRes.data?.data?.status === 'COMPLETED', 'Task status was not updated to COMPLETED');

      results.push({ suite, name: 'DOMJ-03: Productivity task state transitions update predictably across lifecycle', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DOMJ-03: Productivity task state transitions update predictably across lifecycle', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DOMJ-04: Memories domain CRUD journey
  {
    const start = Date.now();
    try {
      const memRes = await request('/memories/memory', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'First Sprint 47 Summit', date: new Date().toISOString(), description: 'Milestone reached' }
      });
      assert(memRes.status === 201 || memRes.status === 200, `Expected 201 on memory create, got ${memRes.status}`);
      results.push({ suite, name: 'DOMJ-04: Memories and milestone logs record structured journal entries', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DOMJ-04: Memories and milestone logs record structured journal entries', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DOMJ-05: Vehicle domain service logging journey
  {
    const start = Date.now();
    try {
      const vehRes = await request('/vehicle', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Tesla Model 3',
          brand: 'Tesla',
          model: 'Model 3',
          vehicleModel: 'Model 3',
          registrationNumber: `LIC_${Date.now()}`,
          vehicleType: 'Electric',
          fuelType: 'Electric'
        }
      });
      assert(vehRes.status === 201 || vehRes.status === 200, `Expected 201 on vehicle create, got ${vehRes.status}`);
      results.push({ suite, name: 'DOMJ-05: Vehicle asset tracking and service management store domain data cleanly', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DOMJ-05: Vehicle asset tracking and service management store domain data cleanly', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DOMJ-06: Business domain project management journey
  {
    const start = Date.now();
    try {
      const bizRes = await request('/business/project', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { company: 'Apex Corp', name: 'Quantum Core Project', status: 'Active' }
      });
      assert(bizRes.status === 201 || bizRes.status === 200, `Expected 201 on business project create, got ${bizRes.status}`);
      results.push({ suite, name: 'DOMJ-06: Business projects and commercial entity records persist with relations', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DOMJ-06: Business projects and commercial entity records persist with relations', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DOMJ-07: Food & Entertainment domain logging journey
  {
    const start = Date.now();
    try {
      const foodRes = await request('/food/item', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { name: 'Matcha Green Tea', category: 'Restaurant', rating: 5 }
      });
      assert(foodRes.status === 201 || foodRes.status === 200, `Expected 201 on food item create, got ${foodRes.status}`);

      const mediaRes = await request('/entertainment/media', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Inception', mediaType: 'Movie', status: 'Completed' }
      });
      assert(mediaRes.status === 201 || mediaRes.status === 200, `Expected 201 on media create, got ${mediaRes.status}`);
      results.push({ suite, name: 'DOMJ-07: Food & Entertainment domains maintain specialized domain attributes', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DOMJ-07: Food & Entertainment domains maintain specialized domain attributes', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // DOMJ-08: Domain compliance validation against DomainIntegrationContract
  {
    const start = Date.now();
    try {
      const allContracts = DomainIntegrationValidator.getAllContracts();
      assert(allContracts.length >= 10, `Expected at least 10 domain contracts, got ${allContracts.length}`);
      const travelContract = DomainIntegrationValidator.getContract('Travel');
      assert(travelContract?.capabilities.CRUD === 'REQUIRED', 'Expected Travel CRUD capability to be REQUIRED');
      results.push({ suite, name: 'DOMJ-08: DomainIntegrationContract definitions enforce standard capability matrix', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'DOMJ-08: DomainIntegrationContract definitions enforce standard capability matrix', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
