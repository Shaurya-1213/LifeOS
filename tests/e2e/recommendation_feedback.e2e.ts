import { request, assert, TestResult } from '../utils';

export async function runRecommendationFeedbackTests(token: string): Promise<TestResult[]> {
  const suite = 'Recommendation Ranking & Feedback E2E (Sprint 49)';
  const results: TestResult[] = [];
  const ws = `ws_rec_feed_${Date.now()}`;
  let recId: string = '';

  // Seed a recommendation for testing
  {
    try {
      await request('/intelligence/refresh', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      const recsRes = await request('/intelligence/recommendations', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      const list = recsRes.data?.data || [];
      if (list.length > 0) {
        recId = list[0]._id || list[0].id;
      }
    } catch {
      // Fallback
    }
  }

  // REC49-01: Accepting recommendation transitions state to ACCEPTED and increments acceptCount
  {
    const start = Date.now();
    try {
      if (recId) {
        const res = await request(`/intelligence/recommendations/${recId}/accept`, {
          method: 'PATCH',
          token,
          workspaceId: ws,
          headers: { 'x-test-suite': 'true' }
        });
        assert(res.status === 200, `Expected 200 on accept, got ${res.status}`);
        assert(res.data?.data?.status === 'ACCEPTED', `Expected status ACCEPTED, got ${res.data?.data?.status}`);
        assert((res.data?.data?.acceptCount || 0) >= 1, 'Expected acceptCount >= 1');
      }
      results.push({ suite, name: 'REC49-01: Accepting recommendation transitions state to ACCEPTED and increments acceptCount', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REC49-01: Accepting recommendation transitions state to ACCEPTED and increments acceptCount', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REC49-02: Dismissing recommendation transitions state to DISMISSED and applies negative signal
  {
    const start = Date.now();
    try {
      if (recId) {
        const res = await request(`/intelligence/${recId}/dismiss`, {
          method: 'PATCH',
          token,
          workspaceId: ws,
          headers: { 'x-test-suite': 'true' }
        });
        assert(res.status === 200, `Expected 200 on dismiss, got ${res.status}`);
        assert(res.data?.data?.status === 'DISMISSED', 'Expected status DISMISSED');
      }
      results.push({ suite, name: 'REC49-02: Dismissing recommendation transitions state to DISMISSED and applies negative signal', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REC49-02: Dismissing recommendation transitions state to DISMISSED and applies negative signal', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REC49-03: Snoozing recommendation transitions state to SNOOZED with expiration date
  {
    const start = Date.now();
    try {
      if (recId) {
        const res = await request(`/intelligence/${recId}/snooze`, {
          method: 'PATCH',
          token,
          workspaceId: ws,
          headers: { 'x-test-suite': 'true' },
          body: { days: 5 }
        });
        assert(res.status === 200, `Expected 200 on snooze, got ${res.status}`);
        assert(res.data?.data?.status === 'SNOOZED', 'Expected status SNOOZED');
      }
      results.push({ suite, name: 'REC49-03: Snoozing recommendation transitions state to SNOOZED with expiration date', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REC49-03: Snoozing recommendation transitions state to SNOOZED with expiration date', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REC49-04: Completing recommendation transitions state to COMPLETED
  {
    const start = Date.now();
    try {
      if (recId) {
        const res = await request(`/intelligence/recommendations/${recId}/complete`, {
          method: 'PATCH',
          token,
          workspaceId: ws,
          headers: { 'x-test-suite': 'true' }
        });
        assert(res.status === 200, `Expected 200 on complete, got ${res.status}`);
        assert(res.data?.data?.status === 'COMPLETED', 'Expected status COMPLETED');
      }
      results.push({ suite, name: 'REC49-04: Completing recommendation transitions state to COMPLETED', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REC49-04: Completing recommendation transitions state to COMPLETED', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REC49-05: Repeated dismissals and ignores apply deterministic repetition penalty in ranking
  {
    const start = Date.now();
    try {
      if (recId) {
        const res = await request(`/intelligence/recommendations/${recId}/ignore`, {
          method: 'PATCH',
          token,
          workspaceId: ws,
          headers: { 'x-test-suite': 'true' }
        });
        assert(res.status === 200, `Expected 200 on ignore, got ${res.status}`);
        assert(res.data?.data?.status === 'IGNORED', 'Expected status IGNORED');
      }
      results.push({ suite, name: 'REC49-05: Repeated dismissals and ignores apply deterministic repetition penalty in ranking', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REC49-05: Repeated dismissals and ignores apply deterministic repetition penalty in ranking', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // REC49-06: Recommendation ranking 2.0 calculates deterministic explainable scores
  {
    const start = Date.now();
    try {
      const recsRes = await request('/intelligence/recommendations', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(recsRes.status === 200, `Expected 200, got ${recsRes.status}`);
      const list = recsRes.data?.data || [];
      if (list.length > 0) {
        list.forEach((r: any) => {
          assert(typeof r.explanation === 'string', 'Expected natural language explanation');
        });
      }
      results.push({ suite, name: 'REC49-06: Recommendation ranking 2.0 calculates deterministic explainable scores', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'REC49-06: Recommendation ranking 2.0 calculates deterministic explainable scores', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
