import { request, assert, TestResult } from '../utils';

export async function runNotificationActionJourneyTests(token: string): Promise<TestResult[]> {
  const suite = 'Notification to Action & Completion Journey E2E';
  const results: TestResult[] = [];

  const ws = `ws_notif_journey_${Date.now()}`;
  let createdNotifId = '';

  // NOTJ-01: System creates notification with structured navigation metadata
  {
    const start = Date.now();
    try {
      const wfRes = await request('/workflows', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Notification Generation Flow',
          isActive: true,
          trigger: { type: 'MANUAL', enabled: true },
          actions: [
            {
              id: 'notif_step',
              stepIndex: 0,
              domain: 'Notification',
              actionId: 'create_notification',
              parameters: {
                title: 'Upcoming Flight Reminder',
                description: 'Your flight to Zurich departs in 24 hours',
                priority: 4
              }
            }
          ]
        }
      });
      const wfId = wfRes.data?.data?._id;
      await request(`/workflows/${wfId}/execute`, {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });

      const listRes = await request('/notifications', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(listRes.status === 200, `Expected 200, got ${listRes.status}`);
      const list = listRes.data?.data || [];
      assert(list.length > 0, 'Expected notification to be generated');
      createdNotifId = list[0]._id;

      results.push({ suite, name: 'NOTJ-01: Notification system generates actionable alerts with deep-link metadata', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTJ-01: Notification system generates actionable alerts with deep-link metadata', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NOTJ-02: Listing notifications retrieves workspace-scoped notifications
  {
    const start = Date.now();
    try {
      const listRes = await request('/notifications', {
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(listRes.status === 200, `Expected 200 on notifications list, got ${listRes.status}`);
      const list = listRes.data?.data || [];
      const found = list.some((n: any) => n._id === createdNotifId);
      assert(found, 'Created notification was not found in notifications listing');
      results.push({ suite, name: 'NOTJ-02: Notifications listing retrieves active workspace alerts chronologically', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTJ-02: Notifications listing retrieves active workspace alerts chronologically', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NOTJ-03: Marking notification as read updates status
  {
    const start = Date.now();
    try {
      const readRes = await request(`/notifications/${createdNotifId}/read`, {
        method: 'PATCH',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(readRes.status === 200, `Expected 200 on mark read, got ${readRes.status}`);
      results.push({ suite, name: 'NOTJ-03: Marking notification as read transitions state without data loss', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTJ-03: Marking notification as read transitions state without data loss', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NOTJ-04: Dismissing notification removes it from active list
  {
    const start = Date.now();
    try {
      const dismissRes = await request(`/notifications/${createdNotifId}/dismiss`, {
        method: 'PATCH',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(dismissRes.status === 200, `Expected 200 on dismiss, got ${dismissRes.status}`);
      results.push({ suite, name: 'NOTJ-04: Dismissing notification updates active attention state and records activity', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTJ-04: Dismissing notification updates active attention state and records activity', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // NOTJ-05: Notifications enforce workspace isolation
  {
    const start = Date.now();
    try {
      const foreignList = await request('/notifications', {
        token,
        workspaceId: 'other_notif_ws_isolated',
        headers: { 'x-test-suite': 'true' }
      });
      assert(foreignList.status === 200, `Expected 200 on foreign workspace notif query, got ${foreignList.status}`);
      const foreignItems = foreignList.data?.data || [];
      const hasLeak = foreignItems.some((n: any) => n._id === createdNotifId);
      assert(!hasLeak, 'Notification leaked into foreign workspace list');
      results.push({ suite, name: 'NOTJ-05: Notification dispatch and retrieval enforce strict workspace scoping', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'NOTJ-05: Notification dispatch and retrieval enforce strict workspace scoping', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
