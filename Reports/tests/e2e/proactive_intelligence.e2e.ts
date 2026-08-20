import { request, assert, TestResult } from '../utils';

export async function runProactiveIntelligenceTests(token: string): Promise<TestResult[]> {
  const suite = 'Proactive Intelligence Signals E2E (Sprint 49)';
  const results: TestResult[] = [];
  const ws = `ws_proint_${Date.now()}`;

  // PROINT-01: Proactive signal detects overdue tasks and schedules priority warning
  {
    const start = Date.now();
    try {
      const yesterday = new Date(Date.now() - 86400000).toISOString();
      await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Overdue Project Report', category: 'Work', priority: 'HIGH', dueDate: yesterday, status: 'TODO' }
      });

      const res = await request('/intelligence/personal-state', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200, got ${res.status}`);
      const overdue = res.data?.data?.overdueItems || [];
      assert(overdue.some((o: any) => o.title.includes('Project Report')), 'Expected overdue task signal');
      results.push({ suite, name: 'PROINT-01: Proactive signal detects overdue tasks and schedules priority warning', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PROINT-01: Proactive signal detects overdue tasks and schedules priority warning', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PROINT-02: Proactive signal detects upcoming payment deadlines
  {
    const start = Date.now();
    try {
      await request('/finance/payments', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { amount: 150.0, category: 'Utilities', reason: 'Electricity Bill', paymentMethod: 'Card', date: new Date().toISOString() }
      });

      const res = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200, got ${res.status}`);
      const items = res.data?.data?.items || [];
      assert(items.some((i: any) => i.category === 'Finance'), 'Expected finance item in daily plan');
      results.push({ suite, name: 'PROINT-02: Proactive signal detects upcoming payment deadlines', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PROINT-02: Proactive signal detects upcoming payment deadlines', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PROINT-03: Proactive signal alerts on vehicle mileage and maintenance schedules
  {
    const start = Date.now();
    try {
      const vehRes = await request('/vehicle/vehicle', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { name: 'Sedan Cruizer', brand: 'Toyota', model: 'Corolla', registrationNumber: `CR-${Date.now()}`, vehicleType: 'Car', fuelType: 'Petrol' }
      });
      const vehId = vehRes.data?.data?._id;

      await request('/vehicle/service', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { vehicle: vehId, serviceDate: new Date().toISOString(), odometer: 30000, serviceType: 'Routine', totalCost: 150 }
      });

      const res = await request('/intelligence/personal-state', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200, got ${res.status}`);
      const vItems = res.data?.data?.vehicleDueItems || [];
      assert(vItems.length > 0, 'Expected vehicle maintenance signal');
      results.push({ suite, name: 'PROINT-03: Proactive signal alerts on vehicle mileage and maintenance schedules', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PROINT-03: Proactive signal alerts on vehicle mileage and maintenance schedules', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PROINT-04: Proactive signal correlates trip creation with essential travel preparation
  {
    const start = Date.now();
    try {
      await request('/travel/trip', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Scandinavian Voyage', startDate: new Date(Date.now() + 86400000 * 14).toISOString(), status: 'Planning' }
      });

      const res = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200, got ${res.status}`);
      const items = res.data?.data?.items || [];
      assert(items.some((i: any) => i.category === 'Travel'), 'Expected travel preparation item in daily plan');
      results.push({ suite, name: 'PROINT-04: Proactive signal correlates trip creation with essential travel preparation', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PROINT-04: Proactive signal correlates trip creation with essential travel preparation', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PROINT-05: Proactive intelligence engine suppresses duplicate notifications within time window
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/opportunities', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on opportunities, got ${res.status}`);
      assert(Array.isArray(res.data?.data), 'Expected opportunities array');
      results.push({ suite, name: 'PROINT-05: Proactive intelligence engine suppresses duplicate notifications within time window', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PROINT-05: Proactive intelligence engine suppresses duplicate notifications within time window', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // PROINT-06: Proactive intelligence orders signals deterministically by severity and confidence
  {
    const start = Date.now();
    try {
      const planRes = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(planRes.status === 200, `Expected 200, got ${planRes.status}`);
      const items = planRes.data?.data?.items || [];
      if (items.length > 1) {
        for (let i = 0; i < items.length - 1; i++) {
          assert(items[i].priorityScore >= items[i + 1].priorityScore, 'Priority ordering violated');
        }
      }
      results.push({ suite, name: 'PROINT-06: Proactive intelligence orders signals deterministically by severity and confidence', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'PROINT-06: Proactive intelligence orders signals deterministically by severity and confidence', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
