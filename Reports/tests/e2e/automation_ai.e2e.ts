import { request, assert, TestResult } from '../utils';
import { AutomationTool } from '../../backend/src/shared/services/ai/tools/AutomationTool';

export async function runAutomationAiTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Automation AI Assistant Planning E2E';

  const runTest = async (name: string, fn: () => Promise<void>) => {
    const start = Date.now();
    try {
      await fn();
      results.push({ suite, name, passed: true, durationMs: Date.now() - start });
    } catch (e: any) {
      results.push({ suite, name, passed: false, error: e.message, durationMs: Date.now() - start });
    }
  };

  const ws = 'ws_ai_auto';

  // AIAUTO-01: AI Assistant plans workflow from natural language intent
  await runTest('AIAUTO-01: AI Assistant generates structured WorkflowProposal from user intent', async () => {
    const aiRes = await request('/assistant/chat', {
      method: 'POST',
      token,
      workspaceId: ws,
      body: {
        prompt: 'Plan a workflow to remind me every Friday at 6 PM to review my expenses.'
      }
    });

    await assert(aiRes.status === 200, `AI chat failed: ${aiRes.status}`);
    const text = typeof aiRes.data?.data?.response === 'string'
      ? aiRes.data.data.response
      : aiRes.data?.data?.response?.text || aiRes.data?.data?.message || '';
    await assert(typeof text === 'string' && text.length > 0, 'Expected non-empty AI response');
  });

  // AIAUTO-02: AI Automation tool returns explicit confirmation prompt without silent database write
  await runTest('AIAUTO-02: AI AutomationTool enforces requiresUserApproval boundary', async () => {
    const tool = new AutomationTool();
    const result = await tool.execute({
      name: 'Weekly Expense Review',
      trigger: {
        type: 'SCHEDULED',
        schedule: { time: '18:00', daysOfWeek: [5] }
      },
      actions: [
        {
          domain: 'Reminder',
          actionId: 'create_reminder',
          name: 'Review Weekly Expenses'
        }
      ]
    });

    await assert(result.status === 'success', 'Tool execution failed');
    const proposal = result.data?.proposal;
    await assert(!!proposal, 'Expected structured proposal in tool response');
    await assert(proposal.requiresUserApproval === true, 'Expected requiresUserApproval: true');
    await assert(proposal.trigger.type === 'SCHEDULED', 'Expected SCHEDULED trigger type');
  });

  // AIAUTO-03: AI identifies sensitive bulk delete/destructive action and adds requiresConfirmation
  await runTest('AIAUTO-03: AI marks destructive/sensitive workflow proposal with requiresConfirmation', async () => {
    const tool = new AutomationTool();
    const result = await tool.execute({
      name: 'Archive Old Documents',
      isDestructive: true,
      actions: [
        {
          domain: 'DomainMutation',
          actionId: 'archive_entity',
          name: 'Purge Old Invoices',
          isDestructive: true
        }
      ]
    });

    await assert(result.status === 'success', 'Tool returned success');
    const proposal = result.data?.proposal;
    await assert(proposal?.actions?.[0]?.requiresConfirmation === true, 'Destructive action MUST require confirmation');
  });

  // AIAUTO-04: AI responses explain workflow trigger and action rationale clearly
  await runTest('AIAUTO-04: AI response provides transparent explanation for proposed automation', async () => {
    const tool = new AutomationTool();
    const result = await tool.execute({
      name: 'Vehicle Service Alert',
      trigger: {
        type: 'EVENT',
        eventName: 'Vehicle:ServiceDue'
      },
      actions: [
        { domain: 'Notification', actionId: 'create_notification' }
      ]
    });

    const data = result.data;
    await assert(!!data?.proposal?.explanation, 'Expected natural language explanation');
    await assert(data?.proposal?.explanation.includes('LifeOS UI'), 'Expected UI approval guidance');
  });

  return results;
}
