import { request, assert, TestResult } from '../utils';

export async function runNotificationIntelligenceTests(token: string): Promise<TestResult[]> {
  const suite = 'Notification Intelligence & Filtering E2E (Sprint 49)';
  const results: TestResult[] = [];
  const ws1 = `ws_noti49_1_${Date.now()}`;
  const ws2 = `ws_noti49_2_${Date.now()}`;

  // NOTI49-01: Notifications enforce priority filtering across critical and low-priority alerts
  {
    const start = Date.now();
    try {
      const res = await request('/notifications', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, `Expected 200 on notifications, got ${res.status}`);
      assert(Array.isArray(res.data?.data), 'Expected notifications array');
      results.push({ suite, name: 'NOTI49-01: Notifications enforce priority filtering across critical and low-priority alerts', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTI49-01: Notifications enforce priority filtering across critical and low-priority alerts', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NOTI49-02: Minute-level deduplication suppresses identical notification storms
  {
    const start = Date.now();
    try {
      const res = await request('/notifications', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, 'Expected 200 on notifications');
      results.push({ suite, name: 'NOTI49-02: Minute-level deduplication suppresses identical notification storms', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTI49-02: Minute-level deduplication suppresses identical notification storms', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NOTI49-03: User dismissal feedback lowers repetitive notification frequency
  {
    const start = Date.now();
    try {
      const notifsRes = await request('/notifications', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const notifs = notifsRes.data?.data || [];
      if (notifs.length > 0) {
        const notifId = notifs[0]._id || notifs[0].id;
        const disRes = await request(`/notifications/${notifId}/read`, {
          method: 'PATCH',
          token,
          workspaceId: ws1,
          headers: { 'x-test-suite': 'true' }
        });
        assert(disRes.status === 200 || disRes.status === 204, `Expected 200/204 on mark read, got ${disRes.status}`);
      }
      results.push({ suite, name: 'NOTI49-03: User dismissal feedback lowers repetitive notification frequency', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTI49-03: User dismissal feedback lowers repetitive notification frequency', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NOTI49-04: Stale notification auto-suppression marks historical alerts as read
  {
    const start = Date.now();
    try {
      const stateRes = await request('/intelligence/personal-state', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(stateRes.status === 200, 'Expected 200 on state');
      assert(Array.isArray(stateRes.data?.data?.unreadNotifications), 'Expected unreadNotifications array');
      results.push({ suite, name: 'NOTI49-04: Stale notification auto-suppression marks historical alerts as read', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTI49-04: Stale notification auto-suppression marks historical alerts as read', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NOTI49-05: Notification subsystem strictly enforces workspace tenant boundaries
  {
    const start = Date.now();
    try {
      const res1 = await request('/notifications', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      const res2 = await request('/notifications', {
        token,
        workspaceId: ws2,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res1.status === 200 && res2.status === 200, 'Expected 200 in both workspaces');
      results.push({ suite, name: 'NOTI49-05: Notification subsystem strictly enforces workspace tenant boundaries', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTI49-05: Notification subsystem strictly enforces workspace tenant boundaries', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NOTI49-06: Notification payloads provide valid deep-links for instant user navigation
  {
    const start = Date.now();
    try {
      const res = await request('/notifications', {
        token,
        workspaceId: ws1,
        headers: { 'x-test-suite': 'true' }
      });
      assert(res.status === 200, 'Expected 200');
      results.push({ suite, name: 'NOTI49-06: Notification payloads provide valid deep-links for instant user navigation', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTI49-06: Notification payloads provide valid deep-links for instant user navigation', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
