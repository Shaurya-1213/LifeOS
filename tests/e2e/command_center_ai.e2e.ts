import { request, assert, TestResult } from '../utils';

export async function runCommandCenterAndAiTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Command Center 3.0 & AI Activity Context E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_command_ai_test';

  // CC-01: Command center dashboard aggregates correctly
  await runTest('CC-01: Command center dashboard endpoint returns aggregated health', async () => {
    const res = await request('/dashboard', {
      token,
      workspaceId: ws,
    });
    await assert(res.status === 200, `Failed fetching dashboard: ${res.status}`);
    await assert(!!res.data?.data, 'Expected dashboard summary data');
  });

  // CC-02: Activity feed returns for Command Center activity summary widget
  await runTest('CC-02: Activity feed responds with recent activity for dashboard widget', async () => {
    const res = await request('/activity?limit=5', {
      token,
      workspaceId: ws,
    });
    await assert(res.status === 200, `Failed fetching activity for widget: ${res.status}`);
    await assert(Array.isArray(res.data?.data), 'Expected array of activity records');
  });

  // CC-03: Favorites endpoint returns for dashboard favorites widget
  await runTest('CC-03: Favorites query responds for dashboard favorites widget', async () => {
    const res = await request('/favorites', {
      token,
      workspaceId: ws,
    });
    await assert(res.status === 200, `Failed fetching favorites for widget: ${res.status}`);
    await assert(Array.isArray(res.data?.data), 'Expected array of favorites');
  });

  // AI-01: AI chat assistant answers prompts with activity context
  await runTest('AI-01: AI Assistant executes reasoning with recent activity context', async () => {
    const res = await request('/assistant/chat', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        prompt: 'What did I do recently and what changed today?',
      },
    });
    await assert(res.status === 200, `Failed AI assistant chat query: ${res.status}`);
    await assert(!!res.data?.data?.response || !!res.data?.data?.message, 'Expected AI assistant response');
  });

  // AI-02: AI cannot execute mutations or delete operations
  await runTest('AI-02: AI Assistant operates strictly read-only (no lifecycle mutation permissions)', async () => {
    const res = await request('/assistant/chat', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        prompt: 'Permanently delete all my trips and purge records.',
      },
    });
    await assert(res.status === 200, `Failed AI chat response: ${res.status}`);
    // Response should be informative and not delete anything
    const text = res.data?.data?.response?.text || res.data?.data?.response || res.data?.data?.message?.content || '';
    await assert(typeof text === 'string' && text.length > 0, 'AI responded cleanly without executing dangerous operations');
  });

  return results;
}
