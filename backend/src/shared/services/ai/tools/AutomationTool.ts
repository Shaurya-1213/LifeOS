import { IAITool, ToolResult } from '../../../interfaces/ai/AI';

export interface WorkflowProposal {
  name: string;
  description: string;
  trigger: {
    type: 'MANUAL' | 'SCHEDULED' | 'EVENT' | 'CONDITION' | 'INTELLIGENCE';
    eventName?: string;
    schedule?: { time?: string; daysOfWeek?: number[]; intervalMinutes?: number };
    conditions?: any;
  };
  actions: Array<{
    stepIndex: number;
    domain: string;
    actionId: string;
    name: string;
    parameters: Record<string, any>;
    requiresConfirmation?: boolean;
  }>;
  requiresUserApproval: boolean;
  explanation: string;
}

export class AutomationTool implements IAITool {
  name = 'AutomationTool';
  description = 'Plans and structures proposed LifeOS automations from natural language without executing or creating them directly.';
  parametersSchema = {
    name: 'string',
    description: 'string',
    trigger: 'object',
    actions: 'array'
  };
  permissions: 'read' | 'write' | 'none' = 'none';

  async execute(args: any): Promise<ToolResult> {
    const start = performance.now();

    // Guardrail: AI can plan and structure workflows, but cannot directly save or execute them.
    const proposal: WorkflowProposal = {
      name: args.name || 'Automated Workflow Proposal',
      description: args.description || 'Proactively planned workflow based on user intent.',
      trigger: {
        type: args.trigger?.type || 'EVENT',
        eventName: args.trigger?.eventName,
        schedule: args.trigger?.schedule,
        conditions: args.trigger?.conditions
      },
      actions: (args.actions || []).map((a: any, idx: number) => ({
        stepIndex: idx,
        domain: a.domain || 'Notification',
        actionId: a.actionId || 'create_notification',
        name: a.name || `Action Step ${idx + 1}`,
        parameters: a.parameters || {},
        requiresConfirmation: a.requiresConfirmation || a.isDestructive || false
      })),
      requiresUserApproval: true,
      explanation: 'AI has formulated this workflow proposal. Explicit user approval is required in the LifeOS UI to activate.'
    };

    return {
      toolName: this.name,
      status: 'success',
      executionTime: performance.now() - start,
      confidence: 1.0,
      data: {
        message: `I've prepared the workflow proposal for "${proposal.name}". Please review and confirm to activate.`,
        proposal
      }
    };
  }
}
