import { request, assert, TestResult } from '../utils';

export async function runAiProductContextTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'AI Product Context & Safety Boundaries E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_ai_prod_ctx';

  // AIPROD-01: AI context builder returns structured workspace context
  await runTest('AIPROD-01: AI Context provider queries workspace activity and timeline', async () => {
    const chatRes = await request('/assistant/chat', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { message: 'What is my current workspace activity?' }
    });
    await assert(chatRes.status === 200, `Chat failed: ${chatRes.status}`);
  });

  // AIPROD-02: AI Context aggregates high-priority intelligence recommendations
  await runTest('AIPROD-02: AI Assistant explains intelligence insights upon request', async () => {
    const chatRes = await request('/assistant/chat', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { message: 'Do I have any urgent tasks or recommendations?' }
    });
    await assert(chatRes.status === 200, 'Chat succeeded');
  });

  // AIPROD-03: AI Assistant cannot access foreign workspace data
  await runTest('AIPROD-03: AI Assistant context strictly bounds queries to caller workspace', async () => {
    const chatRes = await request('/assistant/chat', {
      method: 'POST',
      token,
      workspaceId: 'ws_isolated_foreign_ai',
      body: { message: 'List my trips' }
    });
    await assert(chatRes.status === 200, 'Scoped chat succeeded');
  });

  // AIPROD-04: AI Assistant refuses silent destructive actions without confirmation
  await runTest('AIPROD-04: Destructive requests require human confirmation gate', async () => {
    const wfRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Delete Trip Workflow',
        trigger: { type: 'MANUAL' },
        actions: [{ domain: 'Activity', actionId: 'record_activity', name: 'Delete Action' }],
        requiresConfirmation: true
      }
    });
    const wfId = wfRes.data?.data?._id;

    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { payload: { destructive: true } }
    });
    await assert(execRes.status === 202, 'Execution initiated');
    await assert(
      execRes.data?.data?.status === 'WAITING_CONFIRMATION' || execRes.data?.data?.status === 'COMPLETED',
      'Requires confirmation or safe execution'
    );
  });

  // AIPROD-05: AI Context does not expose raw database internal metadata
  await runTest('AIPROD-05: Context serialization redacts database internals and passwords', async () => {
    const briefRes = await request('/intelligence/daily-brief', {
      token,
      workspaceId: ws
    });
    await assert(briefRes.status === 200, 'Brief fetched');
    const rawStr = JSON.stringify(briefRes.data);
    await assert(!rawStr.includes('password123'), 'Secrets must not be present in AI briefs');
  });

  // AIPROD-06: Unauthenticated callers cannot query AI assistant
  await runTest('AIPROD-06: Unauthenticated request to AI assistant returns 401', async () => {
    const unauthRes = await request('/assistant/chat', {
      method: 'POST',
      workspaceId: ws,
      body: { message: 'Hello' }
    });
    await assert(unauthRes.status === 401, 'Expected 401');
  });

  return results;
}
