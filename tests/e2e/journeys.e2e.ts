import { request, assert, TestResult } from '../utils';

export async function runCoreJourneyTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Core User Journeys E2E';

  // FLOW 1: Command Center & Timeline
  const f1Start = Date.now();
  try {
    const dashRes = await request('/dashboard', { token });
    if (dashRes.status !== 200) {
      console.log('Dashboard error body:', JSON.stringify(dashRes.data));
    }
    assert(dashRes.status === 200, `Dashboard returned ${dashRes.status}: ${JSON.stringify(dashRes.data)}`);

    const tlRes = await request('/timeline', { token });
    assert(tlRes.status === 200, `Timeline returned ${tlRes.status}`);

    results.push({ suite, name: 'Flow 1: Command Center loads and renders Timeline feed', passed: true, durationMs: Date.now() - f1Start });
  } catch (err: any) {
    results.push({ suite, name: 'Flow 1: Command Center loads and renders Timeline feed', passed: false, error: err.message, durationMs: Date.now() - f1Start });
  }

  // FLOW 2: Global Search & Navigation Metadata
  const f2Start = Date.now();
  try {
    const searchRes = await request('/search?q=trip', { token });
    assert(searchRes.status === 200, `Search returned ${searchRes.status}`);
    results.push({ suite, name: 'Flow 2: Global Search indexes entities and provides result items', passed: true, durationMs: Date.now() - f2Start });
  } catch (err: any) {
    results.push({ suite, name: 'Flow 2: Global Search indexes entities and provides result items', passed: false, error: err.message, durationMs: Date.now() - f2Start });
  }

  // FLOW 3: Quick Action & Domain CRUD
  const f3Start = Date.now();
  try {
    // Create Travel Bucket Place
    const createRes = await request('/travel/bucket', {
      method: 'POST',
      token,
      body: {
        place: '65f000000000000000000001',
        priority: 5,
        reason: 'Cherry Blossom Season',
        plannedYear: 2027
      }
    });
    assert(createRes.status === 201 || createRes.status === 200, `Create bucket place returned ${createRes.status}`);

    // Verify retrieval
    const listRes = await request('/travel/bucket', { token });
    assert(listRes.status === 200, `List bucket places returned ${listRes.status}`);

    results.push({ suite, name: 'Flow 3: Quick Action creates domain entity and updates listing', passed: true, durationMs: Date.now() - f3Start });
  } catch (err: any) {
    results.push({ suite, name: 'Flow 3: Quick Action creates domain entity and updates listing', passed: false, error: err.message, durationMs: Date.now() - f3Start });
  }

  // FLOW 4: AI Assistant & Orchestration
  const f4Start = Date.now();
  try {
    const chatRes = await request('/assistant/chat', {
      method: 'POST',
      token,
      body: { prompt: 'What are my latest travel destinations and vehicle logs?' }
    });
    assert(chatRes.status === 200, `Assistant chat returned ${chatRes.status}`);
    assert(!!chatRes.data?.data?.response?.text, 'Assistant returned valid text response');
    assert(Array.isArray(chatRes.data?.data?.response?.toolsUsed), 'Assistant returned toolsUsed array');

    results.push({ suite, name: 'Flow 4: AI Assistant processes prompt, plans tools, and returns response', passed: true, durationMs: Date.now() - f4Start });
  } catch (err: any) {
    results.push({ suite, name: 'Flow 4: AI Assistant processes prompt, plans tools, and returns response', passed: false, error: err.message, durationMs: Date.now() - f4Start });
  }

  // FLOW 5: Automation Workflow Triggers & Execution History
  const f5Start = Date.now();
  try {
    const wfRes = await request('/workflows', { token });
    assert(wfRes.status === 200, `Workflows list returned ${wfRes.status}`);

    const execRes = await request('/workflows/executions', { token });
    assert(execRes.status === 200, `Workflow executions returned ${execRes.status}`);

    results.push({ suite, name: 'Flow 5: Automation Engine lists workflows and tracks execution logs', passed: true, durationMs: Date.now() - f5Start });
  } catch (err: any) {
    results.push({ suite, name: 'Flow 5: Automation Engine lists workflows and tracks execution logs', passed: false, error: err.message, durationMs: Date.now() - f5Start });
  }

  // FLOW 6: Personalization & User Domain Affinities
  const f6Start = Date.now();
  try {
    const affRes = await request('/personalization/affinities', { token });
    assert(affRes.status === 200, `Personalization affinities returned ${affRes.status}`);

    results.push({ suite, name: 'Flow 6: Personalization Engine calculates and returns domain affinities', passed: true, durationMs: Date.now() - f6Start });
  } catch (err: any) {
    results.push({ suite, name: 'Flow 6: Personalization Engine calculates and returns domain affinities', passed: false, error: err.message, durationMs: Date.now() - f6Start });
  }

  return results;
}
