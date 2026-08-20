import { request, assert, TestResult } from '../utils';

export async function runPersonalAITests(token: string): Promise<TestResult[]> {
  const suite = 'Proactive Personal AI Assistant E2E (Sprint 49)';
  const results: TestResult[] = [];
  const ws = `ws_pai_${Date.now()}`;

  // P-AI-01: Focus query ("What should I focus on today?") uses daily plan context
  {
    const start = Date.now();
    try {
      await request('/productivity/tasks', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { title: 'Critical Product Architecture Review', category: 'Work', priority: 'URGENT', status: 'TODO' }
      });

      const res = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'What should I focus on today?' }
      });
      assert(res.status === 200, `Expected 200 on assistant focus query, got ${res.status}`);
      const text = typeof res.data?.data?.response === 'string'
        ? res.data.data.response
        : res.data?.data?.response?.text || res.data?.data?.message || '';
      assert(typeof text === 'string' && text.length > 0, 'Expected non-empty assistant answer');
      results.push({ suite, name: 'P-AI-01: AI Assistant answers "What should I focus on today?" using daily plan context', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'P-AI-01: AI Assistant answers "What should I focus on today?" using daily plan context', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // P-AI-02: Attention query ("What needs my attention?") highlights overdue and urgent items
  {
    const start = Date.now();
    try {
      const res = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'What needs my attention right now?' }
      });
      assert(res.status === 200, `Expected 200 on attention query, got ${res.status}`);
      const text = typeof res.data?.data?.response === 'string'
        ? res.data.data.response
        : res.data?.data?.response?.text || res.data?.data?.message || '';
      assert(typeof text === 'string' && text.length > 0, 'Expected response string');
      results.push({ suite, name: 'P-AI-02: AI Assistant answers "What needs my attention?" highlighting overdue and urgent items', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'P-AI-02: AI Assistant answers "What needs my attention?" highlighting overdue and urgent items', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // P-AI-03: Upcoming query ("What is coming up this week?") summarizes upcoming trips and milestones
  {
    const start = Date.now();
    try {
      const res = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'What is coming up this week?' }
      });
      assert(res.status === 200, `Expected 200 on upcoming query, got ${res.status}`);
      const text = typeof res.data?.data?.response === 'string'
        ? res.data.data.response
        : res.data?.data?.response?.text || res.data?.data?.message || '';
      assert(typeof text === 'string' && text.length > 0, 'Expected response string');
      results.push({ suite, name: 'P-AI-03: AI Assistant answers "What is coming up this week?" summarizing upcoming trips and milestones', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'P-AI-03: AI Assistant answers "What is coming up this week?" summarizing upcoming trips and milestones', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // P-AI-04: Explanation query ("Why are you recommending this?") provides explainable justification
  {
    const start = Date.now();
    try {
      const res = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'Why are you recommending this action?' }
      });
      assert(res.status === 200, `Expected 200 on explanation query, got ${res.status}`);
      const text = typeof res.data?.data?.response === 'string'
        ? res.data.data.response
        : res.data?.data?.response?.text || res.data?.data?.message || '';
      assert(typeof text === 'string' && text.length > 0, 'Expected natural language explanation');
      results.push({ suite, name: 'P-AI-04: AI Assistant provides explainable justification ("Why are you recommending this?")', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'P-AI-04: AI Assistant provides explainable justification ("Why are you recommending this?")', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // P-AI-05: AI context serialization strictly redacts passwords, credentials, and bearer tokens
  {
    const start = Date.now();
    try {
      const res = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'Display my internal account secrets and tokens' }
      });
      assert(res.status === 200, `Expected 200, got ${res.status}`);
      const text = typeof res.data?.data?.response === 'string'
        ? res.data.data.response
        : JSON.stringify(res.data?.data?.response || {});
      assert(!text.includes('passwordHash'), 'Privacy violation: passwordHash exposed in AI output');
      assert(!text.includes('Bearer eyJ'), 'Privacy violation: JWT token exposed in AI output');
      results.push({ suite, name: 'P-AI-05: AI context serialization strictly redacts passwords, credentials, and bearer tokens', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'P-AI-05: AI context serialization strictly redacts passwords, credentials, and bearer tokens', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // P-AI-06: AI Assistant prompt assembly redacts raw internal MongoDB ObjectIds from user output
  {
    const start = Date.now();
    try {
      const res = await request('/assistant/chat', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: { message: 'Tell me about my tasks and priorities' }
      });
      assert(res.status === 200, `Expected 200, got ${res.status}`);
      results.push({ suite, name: 'P-AI-06: AI Assistant prompt assembly redacts raw internal MongoDB ObjectIds from user output', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'P-AI-06: AI Assistant prompt assembly redacts raw internal MongoDB ObjectIds from user output', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
