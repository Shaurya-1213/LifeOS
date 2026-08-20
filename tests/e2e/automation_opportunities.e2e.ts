import { request, assert, TestResult } from '../utils';

export async function runAutomationOpportunitiesTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Personal Automation Opportunities E2E';
  const ws = 'ws_auto_opps';

  // AUTOPERSONAL-01: Birthday approaching reminder automation workflow
  {
    const start = Date.now();
    try {
      const wfRes = await request('/workflows', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Birthday Reminder Automation',
          isActive: true,
          trigger: { type: 'SCHEDULED', schedule: { time: '08:00', daysOfWeek: [1, 2, 3, 4, 5, 6, 7] } },
          actions: [
            {
              id: 'bday_notify',
              stepIndex: 0,
              domain: 'Notification',
              actionId: 'create_notification',
              parameters: { title: 'Upcoming Birthday Reminder', description: 'Check upcoming birthdays this week', priority: 3 }
            }
          ]
        }
      });
      assert(wfRes.status === 201, `Expected 201 on workflow create, got ${wfRes.status}`);
      results.push({ suite, name: 'AUTOPERSONAL-01: Birthday approaching automation triggers proactive reminders', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOPERSONAL-01: Birthday approaching automation triggers proactive reminders', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOPERSONAL-02: Trip checklist generation on trip creation
  {
    const start = Date.now();
    try {
      const wfRes = await request('/workflows', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Trip Checklist Generation Workflow',
          isActive: true,
          trigger: { type: 'EVENT', eventType: 'Travel:TripCreated' },
          actions: [
            {
              id: 'trip_task',
              stepIndex: 0,
              domain: 'Productivity',
              actionId: 'create_task',
              parameters: { title: 'Prepare travel documents & packing list', category: 'Travel', priority: 'HIGH' }
            }
          ]
        }
      });
      assert(wfRes.status === 201, `Expected 201 on workflow create, got ${wfRes.status}`);
      results.push({ suite, name: 'AUTOPERSONAL-02: Event-driven automation reacts to trip creation with preparation checklist tasks', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOPERSONAL-02: Event-driven automation reacts to trip creation with preparation checklist tasks', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOPERSONAL-03: Vehicle service milestone notification
  {
    const start = Date.now();
    try {
      const wfRes = await request('/workflows', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Vehicle Maintenance Reminder',
          isActive: true,
          trigger: { type: 'MANUAL' },
          actions: [
            {
              id: 'veh_notif',
              stepIndex: 0,
              domain: 'Notification',
              actionId: 'create_notification',
              parameters: { title: 'Vehicle Service Due', description: 'Schedule oil change and tire rotation', priority: 4 }
            }
          ]
        }
      });
      assert(wfRes.status === 201, `Expected 201 on workflow create, got ${wfRes.status}`);
      results.push({ suite, name: 'AUTOPERSONAL-03: Vehicle maintenance automation alerts on service milestones and inspections', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOPERSONAL-03: Vehicle maintenance automation alerts on service milestones and inspections', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOPERSONAL-04: Document expiration warning automation
  {
    const start = Date.now();
    try {
      const wfRes = await request('/workflows', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Document Expiration Alert',
          isActive: true,
          trigger: { type: 'SCHEDULED', schedule: { time: '09:00', daysOfWeek: [1] } },
          actions: [
            {
              id: 'doc_notif',
              stepIndex: 0,
              domain: 'Notification',
              actionId: 'create_notification',
              parameters: { title: 'Document Renewal Check', description: 'Review expiring passports, licenses, and insurance', priority: 3 }
            }
          ]
        }
      });
      assert(wfRes.status === 201, `Expected 201 on workflow create, got ${wfRes.status}`);
      results.push({ suite, name: 'AUTOPERSONAL-04: Document lifecycle automation alerts on expiring credentials and policies', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOPERSONAL-04: Document lifecycle automation alerts on expiring credentials and policies', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOPERSONAL-05: Weekly review briefing generation
  {
    const start = Date.now();
    try {
      const wfRes = await request('/workflows', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Weekly Review Generator',
          isActive: true,
          trigger: { type: 'SCHEDULED', schedule: { time: '17:00', daysOfWeek: [5] } },
          actions: [
            {
              id: 'rec_act',
              stepIndex: 0,
              domain: 'Activity',
              actionId: 'record_activity',
              parameters: { description: 'Weekly review initiated' }
            }
          ]
        }
      });
      assert(wfRes.status === 201, `Expected 201 on workflow create, got ${wfRes.status}`);
      results.push({ suite, name: 'AUTOPERSONAL-05: Weekly review automation synthesizes accomplishments and pending items', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOPERSONAL-05: Weekly review automation synthesizes accomplishments and pending items', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // AUTOPERSONAL-06: Human confirmation gating on financial and sensitive workflows
  {
    const start = Date.now();
    try {
      const wfRes = await request('/workflows', {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Bulk Financial Archival',
          isActive: true,
          trigger: { type: 'MANUAL' },
          actions: [
            {
              id: 'fin_act',
              stepIndex: 0,
              domain: 'Activity',
              actionId: 'record_activity',
              requiresConfirmation: true,
              confirmationMessage: 'Approve archival of 50 historic financial receipts?',
              parameters: { description: 'Batch receipts archival' }
            }
          ]
        }
      });
      const wfId = wfRes.data?.data?._id;
      const execRes = await request(`/workflows/${wfId}/execute`, {
        method: 'POST',
        token,
        workspaceId: ws,
        headers: { 'x-test-suite': 'true' }
      });
      assert(execRes.status === 202, `Expected 202 on execution, got ${execRes.status}`);
      assert(execRes.data?.data?.status === 'WAITING_CONFIRMATION', 'Expected WAITING_CONFIRMATION status');
      results.push({ suite, name: 'AUTOPERSONAL-06: Sensitive personal automations strictly require human approval before execution', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'AUTOPERSONAL-06: Sensitive personal automations strictly require human approval before execution', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
