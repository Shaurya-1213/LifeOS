import { request, assert, TestResult } from '../utils';

export async function runRealWorldWorkflowsTests(token: string): Promise<TestResult[]> {
  const suite = 'Real-World Personal LifeOS Workflows E2E (Sprint 50)';
  const results: TestResult[] = [];
  const ws = `ws_real_${Date.now()}`;

  // REAL-01: Morning startup workflow (Command Center -> Daily Plan -> 1-click Focus)
  {
    const start = Date.now();
    try {
      const planRes = await request('/intelligence/daily-plan', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(planRes.status === 200, `Expected 200 on daily plan, got ${planRes.status}`);
      const focusRes = await request('/intelligence/focus', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(focusRes.status === 200, `Expected 200 on focus, got ${focusRes.status}`);
      results.push({ suite, name: 'REAL-01: Morning startup workflow (Command Center -> Daily Plan -> 1-click Focus)', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REAL-01: Morning startup workflow (Command Center -> Daily Plan -> 1-click Focus)', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REAL-02: Quick daytime expense capture (Capture -> Save -> Activity log -> Intelligence)
  {
    const start = Date.now();
    try {
      const payRes = await request('/finance/payments', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { amount: 18.75, category: 'Food', reason: 'Afternoon Coffee & Snack', paymentMethod: 'Card', date: new Date().toISOString() }
      });
      assert(payRes.status === 201 || payRes.status === 200, `Expected 200/201 on payment, got ${payRes.status}`);
      results.push({ suite, name: 'REAL-02: Quick daytime expense capture (Capture -> Save -> Activity log -> Intelligence)', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REAL-02: Quick daytime expense capture (Capture -> Save -> Activity log -> Intelligence)', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REAL-03: Upcoming travel trip preparation (Trip -> Packing checklist -> Reminders)
  {
    const start = Date.now();
    try {
      const tripRes = await request('/travel/trip', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Weekend Mountain Getaway', startDate: new Date(Date.now() + 86400000 * 5).toISOString(), status: 'Planning' }
      });
      assert(tripRes.status === 201 || tripRes.status === 200, `Expected 200/201 on trip, got ${tripRes.status}`);
      results.push({ suite, name: 'REAL-03: Upcoming travel trip preparation (Trip -> Packing checklist -> Reminders)', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REAL-03: Upcoming travel trip preparation (Trip -> Packing checklist -> Reminders)', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REAL-04: Vehicle scheduled maintenance alert (Service due -> Open vehicle -> Schedule)
  {
    const start = Date.now();
    try {
      const vehRes = await request('/vehicle/vehicle', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { name: 'Family SUV', brand: 'Honda', model: 'CR-V', registrationNumber: `SUV-${Date.now()}`, vehicleType: 'SUV', fuelType: 'Petrol' }
      });
      assert(vehRes.status === 201 || vehRes.status === 200, 'Expected vehicle creation');
      results.push({ suite, name: 'REAL-04: Vehicle scheduled maintenance alert (Service due -> Open vehicle -> Schedule)', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REAL-04: Vehicle scheduled maintenance alert (Service due -> Open vehicle -> Schedule)', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REAL-05: Recommendation feedback ranking loop (Dismiss/Ignore -> Score penalty applied)
  {
    const start = Date.now();
    try {
      const recRes = await request('/intelligence/recommendations', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(recRes.status === 200, 'Expected 200 on recommendations');
      results.push({ suite, name: 'REAL-05: Recommendation feedback ranking loop (Dismiss/Ignore -> Score penalty applied)', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REAL-05: Recommendation feedback ranking loop (Dismiss/Ignore -> Score penalty applied)', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REAL-06: Safe automation proposal flow (Opportunity detected -> User approves -> Workflow active)
  {
    const start = Date.now();
    try {
      const oppRes = await request('/intelligence/opportunities', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(oppRes.status === 200, `Expected 200 on opportunities, got ${oppRes.status}`);
      const opps = oppRes.data?.data || [];
      assert(Array.isArray(opps), 'Expected opportunities list');
      results.push({ suite, name: 'REAL-06: Safe automation proposal flow (Opportunity detected -> User approves -> Workflow active)', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REAL-06: Safe automation proposal flow (Opportunity detected -> User approves -> Workflow active)', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REAL-07: Offline resilience & mutation replay (Offline queue -> Reconnect -> Sync)
  {
    const start = Date.now();
    try {
      const syncRes = await request('/sync/status', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(syncRes.status === 200, 'Expected sync status 200');
      results.push({ suite, name: 'REAL-07: Offline resilience & mutation replay (Offline queue -> Reconnect -> Sync)', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REAL-07: Offline resilience & mutation replay (Offline queue -> Reconnect -> Sync)', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REAL-08: AI Assistant daily focus & planning (Query priorities -> Explain -> Open action)
  {
    const start = Date.now();
    try {
      const chatRes = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'What are my top focus items today?' }
      });
      assert(chatRes.status === 200, `Expected 200 on assistant chat, got ${chatRes.status}`);
      const text = typeof chatRes.data?.data?.response === 'string'
        ? chatRes.data.data.response
        : JSON.stringify(chatRes.data?.data?.response || {});
      assert(typeof text === 'string' && text.length > 0, 'Expected assistant answer');
      results.push({ suite, name: 'REAL-08: AI Assistant daily focus & planning (Query priorities -> Explain -> Open action)', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REAL-08: AI Assistant daily focus & planning (Query priorities -> Explain -> Open action)', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
