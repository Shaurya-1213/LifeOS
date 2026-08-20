import { request, assert, TestResult } from '../utils';

export async function runAutomationConditionsTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation Condition Engine E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_cond_alpha';

  // COND-01: Step with matching condition executes successfully
  await runTest('COND-01: Step with matching condition (amount > 100) executes', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'High Expense Monitor',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'act_high_expense',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            condition: {
              field: 'amount',
              operator: 'greaterThan',
              value: 100
            },
            parameters: {
              description: 'Large expense detected: ${{amount}}'
            }
          }
        ]
      }
    });

    await assert(createRes.status === 201, `Failed to create workflow: ${createRes.status}`);
    const wfId = createRes.data?.data?._id;

    // Execute with matching variable amount = 250
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        payload: {},
        variables: { amount: 250 }
      }
    });

    await assert(execRes.status === 202, `Failed execution: ${execRes.status}`);
    await assert(execRes.data?.data?.status === 'COMPLETED', 'Expected status COMPLETED');
    await assert(execRes.data?.data?.metrics?.actionsExecuted === 1, 'Expected 1 action executed');
  });

  // COND-02: Step with failing condition is skipped cleanly
  await runTest('COND-02: Step with non-matching condition is skipped cleanly', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'VIP Category Monitor',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'act_vip',
            stepIndex: 0,
            domain: 'Notification',
            actionId: 'create_notification',
            condition: {
              field: 'category',
              operator: 'equals',
              value: 'VIP'
            },
            parameters: {
              title: 'VIP Alert'
            }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;

    // Execute with category = 'Regular'
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        variables: { category: 'Regular' }
      }
    });

    await assert(execRes.status === 202, `Failed execution: ${execRes.status}`);
    await assert(execRes.data?.data?.metrics?.actionsExecuted === 0, 'Expected 0 actions executed (skipped)');
    const stepLogs = execRes.data?.data?.stepLogs || [];
    await assert(stepLogs.length > 0 && stepLogs[0].status === 'Skipped', 'Expected step log status to be Skipped');
  });

  // COND-03: Compound condition group with logical AND and OR operators
  await runTest('COND-03: Compound condition group with logical AND / OR', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Complex Rule Filter',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'act_complex',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            condition: {
              logicalOperator: 'AND',
              rules: [
                { field: 'category', operator: 'in', value: ['Travel', 'Lodging', 'Flight'] },
                { field: 'cost', operator: 'greaterThanOrEqual', value: 500 }
              ]
            },
            parameters: {
              description: 'Travel cost high'
            }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;

    // 1. Matches both
    const passRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { variables: { category: 'Flight', cost: 750 } }
    });
    await assert(passRes.data?.data?.metrics?.actionsExecuted === 1, 'Expected action executed for matching AND condition');

    // 2. Fails cost rule
    const failRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { variables: { category: 'Flight', cost: 100 } }
    });
    await assert(failRes.data?.data?.metrics?.actionsExecuted === 0, 'Expected action skipped for failing cost');
  });

  // COND-04: Missing / undefined variable evaluates safely without crashing
  await runTest('COND-04: Missing context variable evaluates safely without exceptions', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Missing Property Safety Test',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'act_safe',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            condition: {
              field: 'deeply.nested.nonexistent.field',
              operator: 'equals',
              value: 'something'
            },
            parameters: {
              description: 'Should not run'
            }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;

    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { variables: {} }
    });

    await assert(execRes.status === 202, 'Expected successful execution handle');
    await assert(execRes.data?.data?.status === 'COMPLETED', 'Expected completion with skipped step');
  });

  // COND-05: Malicious script/prototype injection payload in condition is safely ignored
  await runTest('COND-05: Dangerous prototype/script injection is safely handled', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        name: 'Injection Protection',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'act_inject',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            condition: {
              field: '__proto__.isAdmin',
              operator: 'equals',
              value: true
            },
            parameters: {
              description: 'Injection test'
            }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: ws,
      body: { variables: { isAdmin: true } }
    });

    await assert(execRes.status === 202, 'Execution completed safely');
    await assert(execRes.data?.data?.metrics?.actionsExecuted === 0, 'Dangerous proto check returned undefined/skipped');
  });

  return results;
}
