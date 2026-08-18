import { request, assert, TestResult } from '../utils';

export async function runAutomationSecurityTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation Security & Confirmation Gates E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const wsA = 'ws_sec_alpha';
  const wsB = 'ws_sec_beta';

  let wfAId: string;

  // ASEC-01: Workflows are strictly isolated between workspaces
  await runTest('ASEC-01: Workflows created in Workspace A are invisible in Workspace B', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        name: 'Workspace Alpha Secret Flow',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'act_sec',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            parameters: { description: 'Alpha isolated record' }
          }
        ]
      }
    });

    await assert(createRes.status === 201, `Failed creation: ${createRes.status}`);
    wfAId = createRes.data?.data?._id;

    // Query Workspace B
    const listResB = await request('/workflows', {
      token,
      workspaceId: wsB
    });

    await assert(listResB.status === 200, 'Query B returned 200');
    const itemsB = listResB.data?.data || [];
    const foundInB = itemsB.some((w: any) => (w._id || w.id) === wfAId);
    await assert(!foundInB, 'Workspace A workflow must NOT be returned in Workspace B');
  });

  // ASEC-02: Cross-workspace workflow access and update is rejected with 403
  await runTest('ASEC-02: Cross-workspace workflow get and update returns 403', async () => {
    const getResB = await request(`/workflows/${wfAId}`, {
      token,
      workspaceId: wsB
    });
    await assert(getResB.status === 403, `Expected 403 on cross-workspace get, got ${getResB.status}`);

    const updateResB = await request(`/workflows/${wfAId}`, {
      method: 'PUT',
      token,
      workspaceId: wsB,
      body: { name: 'Hacked Alpha Flow' }
    });
    await assert(updateResB.status === 403, `Expected 403 on cross-workspace update, got ${updateResB.status}`);
  });

  // ASEC-03: Sensitive action with requiresConfirmation pauses at WAITING_CONFIRMATION
  await runTest('ASEC-03: Sensitive action enters WAITING_CONFIRMATION state', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        name: 'Bulk Document Archival',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'step_confirm',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            requiresConfirmation: true,
            confirmationMessage: 'LifeOS wants to archive 14 documents. Approve?',
            parameters: { description: 'Archive batch' }
          },
          {
            id: 'step_after',
            stepIndex: 1,
            domain: 'Notification',
            actionId: 'create_notification',
            parameters: { title: 'Archive complete' }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: { payload: {} }
    });

    await assert(execRes.status === 202, 'Execution created');
    const exec = execRes.data?.data;
    await assert(exec.status === 'WAITING_CONFIRMATION', `Expected WAITING_CONFIRMATION, got ${exec.status}`);
    await assert(!!exec.confirmationPayload, 'Expected confirmationPayload');
    await assert(exec.confirmationPayload?.description.includes('archive 14 documents'), 'Expected confirmation message');
  });

  // ASEC-04: Approval of WAITING_CONFIRMATION execution resumes and completes
  await runTest('ASEC-04: Approve WAITING_CONFIRMATION execution via POST /workflows/executions/:id/approve', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        name: 'Financial Mutation Confirmation Flow',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'step_sensitive',
            stepIndex: 0,
            domain: 'Activity',
            actionId: 'record_activity',
            requiresConfirmation: true,
            parameters: { description: 'Sensitive payroll mutation' }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: { payload: {} }
    });

    const execId = execRes.data?.data?.executionId;

    // Approve
    const approveRes = await request(`/workflows/executions/${execId}/approve`, {
      method: 'POST',
      token,
      workspaceId: wsA
    });

    await assert(approveRes.status === 200, `Approval failed: ${approveRes.status}`);
    await assert(approveRes.data?.data?.status === 'COMPLETED', `Expected COMPLETED status after approval, got ${approveRes.data?.data?.status}`);
  });

  // ASEC-05: Template renderer strictly redacts sensitive tokens, passwords, and secrets
  await runTest('ASEC-05: TemplateRenderer redacts sensitive security fields (tokens, passwords)', async () => {
    const createRes = await request('/workflows', {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        name: 'Secret Leak Prevention Flow',
        trigger: { type: 'MANUAL', enabled: true },
        actions: [
          {
            id: 'step_leak_check',
            stepIndex: 0,
            domain: 'Notification',
            actionId: 'create_notification',
            parameters: {
              title: 'Token leak test: {{user.jwt_token}} and password {{user.password}}'
            }
          }
        ]
      }
    });

    const wfId = createRes.data?.data?._id;
    const execRes = await request(`/workflows/${wfId}/execute`, {
      method: 'POST',
      token,
      workspaceId: wsA,
      body: {
        variables: {
          user: { jwt_token: 'secret_jwt_token_12345', password: 'SuperSecretPassword!' }
        }
      }
    });

    await assert(execRes.status === 202, 'Execution returned status');
    const stepLog = execRes.data?.data?.stepLogs?.[0];
    const renderedTitle = stepLog?.result?.title;
    await assert(renderedTitle.includes('[REDACTED]'), `Expected REDACTED in title, got ${renderedTitle}`);
    await assert(!renderedTitle.includes('secret_jwt_token_12345'), 'JWT token must NOT be present');
    await assert(!renderedTitle.includes('SuperSecretPassword!'), 'Password must NOT be present');
  });

  return results;
}
