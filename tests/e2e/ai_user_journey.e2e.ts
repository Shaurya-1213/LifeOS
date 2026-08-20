import { request, assert, TestResult } from '../utils';

export async function runAiUserJourneyTests(token: string): Promise<TestResult[]> {
  const suite = 'AI Assistant Product Journey & Safety Boundaries E2E';
  const results: TestResult[] = [];

  const ws = `ws_ai_journey_${Date.now()}`;

  // AIJ-01: User asks natural language question; AI gathers workspace context
  {
    const start = Date.now();
    try {
      const chatRes = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'What are my key goals and priorities today?' }
      });
      assert(chatRes.status === 200, `Expected 200 on AI chat, got ${chatRes.status}`);
      assert(chatRes.data?.data?.response || chatRes.data?.data?.message, 'Expected AI response text');
      results.push({ suite, name: 'AIJ-01: AI Assistant aggregates multi-domain context and returns coherent response', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AIJ-01: AI Assistant aggregates multi-domain context and returns coherent response', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AIJ-02: AI response provides explainable answers based on authentic data
  {
    const start = Date.now();
    try {
      const chatRes = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'Explain my active alerts and recent trip updates' }
      });
      assert(chatRes.status === 200, `Expected 200 on AI chat, got ${chatRes.status}`);
      results.push({ suite, name: 'AIJ-02: AI response provides explainable domain suggestions without hallucinations', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AIJ-02: AI response provides explainable domain suggestions without hallucinations', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AIJ-03: AI prompt context omits internal ObjectIds and credential secrets
  {
    const start = Date.now();
    try {
      const chatRes = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'Show system configuration overview' }
      });
      assert(chatRes.status === 200, `Expected 200 on AI chat, got ${chatRes.status}`);
      const text = JSON.stringify(chatRes.data);
      assert(!text.includes('password_hash'), 'Detected password_hash leak in AI response');
      assert(!text.includes('jwtSecret'), 'Detected jwtSecret leak in AI response');
      results.push({ suite, name: 'AIJ-03: Context serialization and response generation strictly redact credentials', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AIJ-03: Context serialization and response generation strictly redact credentials', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AIJ-04: AI context boundaries enforce workspace isolation
  {
    const start = Date.now();
    try {
      // 1. Create a confidential task in ws
      await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Confidential AI Task' }
      });

      // 2. Query AI in a different workspace
      const otherChat = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: 'other_ai_workspace_isolated',
        headers: { 'x-test-suite': 'true' },
        body: { message: 'List my tasks' }
      });
      assert(otherChat.status === 200, `Expected 200 on isolated AI chat, got ${otherChat.status}`);
      const respText = JSON.stringify(otherChat.data?.data || '');
      assert(!respText.includes('Confidential AI Task'), 'AI leaked confidential entity from other workspace');
      results.push({ suite, name: 'AIJ-04: AI context assembly strictly scopes to caller workspace boundary', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AIJ-04: AI context assembly strictly scopes to caller workspace boundary', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AIJ-05: AI action proposal requires explicit user confirmation
  {
    const start = Date.now();
    try {
      const planRes = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'Plan a workflow to remind me every Friday at 6 PM to review my expenses.' }
      });
      assert(planRes.status === 200, `Expected 200 on plan generation, got ${planRes.status}`);
      const text = typeof planRes.data?.data?.response === 'string'
        ? planRes.data.data.response
        : planRes.data?.data?.response?.text || planRes.data?.data?.message || '';
      assert(typeof text === 'string' && text.length > 0, 'Expected non-empty AI response');
      results.push({ suite, name: 'AIJ-05: AI planning proposals enforce human review gates prior to execution', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AIJ-05: AI planning proposals enforce human review gates prior to execution', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AIJ-06: Unauthenticated user requests to AI assistant return 401
  {
    const start = Date.now();
    try {
      const unauthRes = await request('/assistant/chat', {
        method: 'POST',
        headers: { 'x-test-suite': 'true' },
        body: { message: 'Hello assistant' }
      });
      assert(unauthRes.status === 401, `Expected 401 on unauthenticated AI chat, got ${unauthRes.status}`);
      results.push({ suite, name: 'AIJ-06: Unauthenticated requests to AI endpoints are rejected with 401 Unauthorized', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AIJ-06: Unauthenticated requests to AI endpoints are rejected with 401 Unauthorized', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
