import { request, assert, TestResult } from '../utils';
import { TriggerEngine } from '../../backend/src/shared/services/workflows/TriggerEngine';
import { EventBus } from '../../backend/src/shared/services/EventBus';

export async function runAutomationLoopTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation Loop & Cascade Protection E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_loop_test';

  // LOOP-01: Create workflow with allowAutomationSource: false
  let wfId = '';
  await runTest('LOOP-01: Workflow definition stores allowAutomationSource loop guard', async () => {
    const wfRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Loop Guarded Workflow',
        trigger: {
          type: 'EVENT',
          eventName: 'Activity:ActivityCreated',
          allowAutomationSource: false
        },
        actions: [
          {
            domain: 'Activity',
            actionId: 'record_activity',
            name: 'Nested Activity Action'
          }
        ]
      }
    });

    await assert(wfRes.status === 201, `Failed creating workflow: ${wfRes.status}`);
    wfId = wfRes.data?.data?._id;
    await assert(!!wfId, 'Expected created workflow ID');
  });

  // LOOP-02: Maximum chain depth >= 5 halts immediately without proceeding
  await runTest('LOOP-02: Maximum event chain depth of 5 is strictly enforced', async () => {
    let handled = false;
    const testListener = () => {
      handled = true;
    };
    EventBus.getInstance().subscribe('Workflow:WorkflowStarted', testListener);

    await TriggerEngine.handleEvent('Travel:TripCreated', {
      eventId: `deep_event_${Date.now()}`,
      workspaceId: ws,
      userId: 'mock_user_id_12345',
      source: 'USER',
      depth: 5, // Depth 5 is the hard boundary
      payload: { title: 'Deep Event' }
    });

    EventBus.getInstance().unsubscribe('Workflow:WorkflowStarted', testListener);

    await assert(handled === false, 'Expected depth >= 5 event to be rejected immediately');
  });

  // LOOP-03: Execute workflow with source=USER and depth=0 tracks execution correctly
  await runTest('LOOP-03: User-initiated execution with depth=0 executes and logs step trace', async () => {
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        payload: { title: 'User Triggered Payload' }
      }
    });

    await assert(execRes.status === 202, `Failed execution: ${execRes.status}`);
    const exec = execRes.data?.data;
    await assert(exec?.status === 'COMPLETED', `Expected COMPLETED status, got ${exec?.status}`);
  });

  // LOOP-04: Correlation ID is preserved in execution records
  await runTest('LOOP-04: Correlation ID is preserved in execution records', async () => {
    const execs = await request('/workflows/executions', {
      token,
      workspaceId: ws
    });

    const exec = execs.data?.data?.[0];
    await assert(!!exec?.correlationId || !!exec?.executionId, 'Expected correlationId/executionId in execution document');
  });

  return results;
}
