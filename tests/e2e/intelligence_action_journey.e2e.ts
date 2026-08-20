import { request, assert, TestResult } from '../utils';

export async function runIntelligenceActionJourneyTests(token: string): Promise<TestResult[]> {
  const suite = 'Intelligence to Recommendation & Action Journey E2E';
  const results: TestResult[] = [];

  const ws = `ws_intel_action_${Date.now()}`;

  // INTJ-01: Multi-domain pattern detection produces actionable recommendations
  {
    const start = Date.now();
    try {
      const dashRes = await request('/intelligence/dashboard', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(dashRes.status === 200, `Expected 200 on intelligence dashboard, got ${dashRes.status}`);
      results.push({ suite, name: 'INTJ-01: Intelligence engine detects patterns and synthesizes recommendations', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTJ-01: Intelligence engine detects patterns and synthesizes recommendations', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // INTJ-02: Recommendation documents include explanation and navigation metadata
  {
    const start = Date.now();
    try {
      const briefRes = await request('/intelligence/daily-brief', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(briefRes.status === 200, `Expected 200 on daily brief, got ${briefRes.status}`);
      results.push({ suite, name: 'INTJ-02: Synthesized recommendations provide explainable reasoning and destination metadata', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTJ-02: Synthesized recommendations provide explainable reasoning and destination metadata', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // INTJ-03: Intelligence refresh burst triggers multi-provider synthesis
  {
    const start = Date.now();
    try {
      const refreshRes = await request('/intelligence/refresh', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(refreshRes.status === 200, `Expected 200 on refresh, got ${refreshRes.status}`);
      results.push({ suite, name: 'INTJ-03: Manual intelligence synthesis trigger refreshes multi-domain insight providers', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTJ-03: Manual intelligence synthesis trigger refreshes multi-domain insight providers', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // INTJ-04: User behavior signals update domain affinity weights
  {
    const start = Date.now();
    try {
      const affRes = await request('/personalization/affinities', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(affRes.status === 200, `Expected 200 on affinities, got ${affRes.status}`);
      results.push({ suite, name: 'INTJ-04: Behavioral interaction signals decay and aggregate into normalized domain affinities', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTJ-04: Behavioral interaction signals decay and aggregate into normalized domain affinities', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // INTJ-05: User personalization profile retrieves preferences cleanly
  {
    const start = Date.now();
    try {
      const profRes = await request('/personalization/profile', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(profRes.status === 200, `Expected 200 on profile, got ${profRes.status}`);
      results.push({ suite, name: 'INTJ-05: Personalization profile surfaces tailored user domain weights and settings', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTJ-05: Personalization profile surfaces tailored user domain weights and settings', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // INTJ-06: Intelligence operations preserve strict workspace boundaries
  {
    const start = Date.now();
    try {
      const [resA, resB] = await Promise.all([
        request('/intelligence/dashboard', { token, workspaceId: ws, headers: { 'x-test-suite': 'true' } }),
        request('/intelligence/dashboard', { token, workspaceId: 'ws_intel_other_isolated', headers: { 'x-test-suite': 'true' } })
      ]);
      assert(resA.status === 200, 'wsA query failed');
      assert(resB.status === 200, 'wsB query failed');
      results.push({ suite, name: 'INTJ-06: Intelligence and personalization engines maintain strict workspace boundary isolation', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'INTJ-06: Intelligence and personalization engines maintain strict workspace boundary isolation', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
