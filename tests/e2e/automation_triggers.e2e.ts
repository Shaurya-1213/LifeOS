import { request, assert, TestResult } from '../utils';

export async function runAutomationTriggersTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation Triggers & Event Engine E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const wsA = 'ws_auto_alpha';
  const wsB = 'ws_auto_beta';

  let manualWfId: string;
  let eventWfId: string;
  let schedWfId: string;

  // AUTO-01: Create manual trigger workflow and execute manually via API
  await runTest('AUTO-01: Create and execute MANUAL trigger workflow', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        name: 'Manual Backup Flow',
        description: 'Explicit manual trigger workflow',
        trigger: {
          type: 'MANUAL',
          enabled: true
        },
        actions: [
          {
            id: 'act_1',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            parameters: {
              description: 'Manual backup executed'
            }
          }
        ]
      }
    });

    await assert(createRes.status === 201, `Expected 201 created, got ${createRes.status}`);
    manualWfId = createRes.data?.data?._id;
    await assert(!!manualWfId, 'Expected created workflow ID');

    const execRes = await request(`/workflows/${manualWfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: { payload: { source: 'User' } }
    });

    await assert(execRes.status === 202, `Expected 202 accepted, got ${execRes.status}`);
    await assert(execRes.data?.data?.status === 'COMPLETED', `Expected COMPLETED status, got ${execRes.data?.data?.status}`);
  });

  // AUTO-02: Create EVENT trigger workflow and verify EventBus trigger matching
  await runTest('AUTO-02: Create EVENT trigger workflow reacting to TripCreated event', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        name: 'Trip Itinerary Reminder',
        description: 'Auto-trigger on TripCreated',
        trigger: {
          type: 'EVENT',
          eventName: 'Travel:TripCreated',
          enabled: true
        },
        actions: [
          {
            id: 'act_notif',
            stepIndex: 0,
            domain: 'Notification',
            actionId: 'create_notification',
            parameters: {
              title: 'New Trip Created: {{destination}}',
              description: 'Remember to plan your itinerary!'
            }
          }
        ]
      }
    });

    await assert(createRes.status === 201, `Failed to create event workflow: ${createRes.status}`);
    eventWfId = createRes.data?.data?._id;
    await assert(!!eventWfId, 'Expected event workflow ID');
  });

  // AUTO-03: Create SCHEDULED trigger workflow with time and interval configuration
  await runTest('AUTO-03: Create SCHEDULED trigger workflow with schedule metadata', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        name: 'Daily Morning Briefing',
        description: 'Scheduled daily workflow at 08:00',
        trigger: {
          type: 'SCHEDULED',
          schedule: {
            time: '08:00',
            daysOfWeek: [1, 2, 3, 4, 5],
            timezone: 'UTC'
          },
          enabled: true
        },
        actions: [
          {
            id: 'act_intel',
            stepIndex: 0,
            domain: 'Intelligence',
            actionId: 'refresh_insights',
            parameters: {}
          }
        ]
      }
    });

    await assert(createRes.status === 201, `Failed to create scheduled workflow: ${createRes.status}`);
    schedWfId = createRes.data?.data?._id;
    await assert(createRes.data?.data?.trigger?.schedule?.time === '08:00', 'Expected 08:00 schedule time');
  });

  // AUTO-04: Create INTELLIGENCE trigger workflow for High Priority insights
  await runTest('AUTO-04: Create INTELLIGENCE trigger workflow reacting to Priority 4+ insights', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        name: 'Critical Insight Alerting',
        trigger: {
          type: 'INTELLIGENCE',
          eventName: 'Intelligence:InsightCreated',
          conditions: {
            field: 'triggerPayload.priority',
            operator: 'greaterThanOrEqual',
            value: 4
          },
          enabled: true
        },
        actions: [
          {
            id: 'act_remind',
            stepIndex: 0,
            domain: 'Reminder',
            actionId: 'create_reminder',
            parameters: {
              title: 'Critical Insight: {{triggerPayload.title}}'
            }
          }
        ]
      }
    });

    await assert(createRes.status === 201, `Expected 201 created, got ${createRes.status}`);
    await assert(createRes.data?.data?.trigger?.type === 'INTELLIGENCE', 'Expected INTELLIGENCE trigger type');
  });

  // AUTO-05: Toggle workflow active state (pause and resume)
  await runTest('AUTO-05: Toggle workflow active / paused state via PATCH /workflows/:id/toggle', async () => {
    const toggleRes = await request(`/workflows/${manualWfId}/toggle`, {
      method: 'PATCH',
      token,
      workspaceId: wsA
    });

    await assert(toggleRes.status === 200, `Expected 200, got ${toggleRes.status}`);
    await assert(toggleRes.data?.data?.isActive === false, 'Expected isActive = false after toggle');

    // Resume
    const resumeRes = await request(`/workflows/${manualWfId}/toggle`, {
      method: 'PATCH',
      token,
      workspaceId: wsA
    });
    await assert(resumeRes.data?.data?.isActive === true, 'Expected isActive = true after second toggle');
  });

  // AUTO-06: Disabled workflow execution attempt is rejected / skipped
  await runTest('AUTO-06: Inactive workflow execution returns 404 or inactive error', async () => {
    // Pause it first
    await request(`/workflows/${manualWfId}/toggle`, {
      method: 'PATCH',
      token,
      workspaceId: wsA
    });

    const execRes = await request(`/workflows/${manualWfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: { payload: {} }
    });

    await assert(execRes.status === 404, `Expected 404 for inactive workflow execution, got ${execRes.status}`);

    // Re-enable for subsequent tests
    await request(`/workflows/${manualWfId}/toggle`, {
      method: 'PATCH',
      token,
      workspaceId: wsA
    });
  });

  return results;
}
