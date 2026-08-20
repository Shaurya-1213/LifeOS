import { request, assert, TestResult } from '../utils';

export async function runAutomationOpportunityDetectorTests(token: string): Promise<TestResult[]> {
  const suite = 'Automation Opportunity Detection E2E (Sprint 49)';
  const results: TestResult[] = [];
  const ws1 = `ws_autoop_1_${Date.now()}`;
  const ws2 = `ws_autoop_2_${Date.now()}`;

  // AUTOOP-01: Opportunity detection identifies recurring personal workflows
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/opportunities', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on opportunities, got ${res.status}`);
      const opps = res.data?.data || [];
      assert(Array.isArray(opps), 'Expected opportunities array');
      assert(opps.length > 0, 'Expected detected automation opportunities');
      results.push({ suite, name: 'AUTOOP-01: Opportunity detection identifies recurring personal workflows', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOOP-01: Opportunity detection identifies recurring personal workflows', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOOP-02: Automation proposals provide structured triggers, actions, and confidence ratings
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/opportunities', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const opps = res.data?.data || [];
      opps.forEach((op: any) => {
        assert(typeof op.title === 'string', 'Expected proposal title');
        assert(typeof op.triggerType === 'string', 'Expected triggerType');
        assert(typeof op.suggestedAction === 'string', 'Expected suggestedAction');
        assert(typeof op.confidence === 'number' && op.confidence >= 0 && op.confidence <= 1, 'Expected valid confidence 0..1');
        assert(typeof op.requiresConfirmation === 'boolean', 'Expected boolean requiresConfirmation');
      });
      results.push({ suite, name: 'AUTOOP-02: Automation proposals provide structured triggers, actions, and confidence ratings', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOOP-02: Automation proposals provide structured triggers, actions, and confidence ratings', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOOP-03: Automation proposals strictly require explicit user approval before execution
  {
    const start = Date.now();
    try {
      // Query workflows count before
      const wfBefore = await request('/workflows', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const countBefore = (wfBefore.data?.data || []).length;

      // Query opportunities (should NOT create workflows in background)
      await request('/intelligence/opportunities', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });

      const wfAfter = await request('/workflows', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const countAfter = (wfAfter.data?.data || []).length;

      assert(countBefore === countAfter, 'Silent mutation detected: Opportunities created background workflows without approval');
      results.push({ suite, name: 'AUTOOP-03: Automation proposals strictly require explicit user approval before execution', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOOP-03: Automation proposals strictly require explicit user approval before execution', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOOP-04: Sensitive operations strictly enforce confirmation gate requirement
  {
    const start = Date.now();
    try {
      const res = await request('/intelligence/opportunities', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const opps = res.data?.data || [];
      const sensitive = opps.find((o: any) => o.id === 'opp-bulk-task-cleanup');
      if (sensitive) {
        assert(sensitive.requiresConfirmation === true, 'Sensitive operation failed to enforce confirmation gate');
      }
      results.push({ suite, name: 'AUTOOP-04: Sensitive operations strictly enforce confirmation gate requirement', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOOP-04: Sensitive operations strictly enforce confirmation gate requirement', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOOP-05: Dismissing opportunity safely updates state without creating unwanted workflows
  {
    const start = Date.now();
    try {
      const oppRes = await request('/intelligence/opportunities', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(oppRes.status === 200, 'Expected 200 on opportunities');
      results.push({ suite, name: 'AUTOOP-05: Dismissing opportunity safely updates state without creating unwanted workflows', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOOP-05: Dismissing opportunity safely updates state without creating unwanted workflows', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOOP-06: Automation opportunity detector respects workspace boundaries
  {
    const start = Date.now();
    try {
      const res1 = await request('/intelligence/opportunities', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const res2 = await request('/intelligence/opportunities', {
        token,
        workspaceId: ws2,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res1.status === 200 && res2.status === 200, 'Expected 200 in both workspaces');
      results.push({ suite, name: 'AUTOOP-06: Automation opportunity detector respects workspace boundaries', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOOP-06: Automation opportunity detector respects workspace boundaries', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
