import { IAITool, ToolResult } from '../../../interfaces/ai/AI';

export class AutomationTool implements IAITool {
  name = 'AutomationTool';
  description = 'Exposes the ability for the AI to declare intent to build a workflow, but prevents it from executing it automatically.';
  parametersSchema = { trigger: 'string', actions: 'array' };
  permissions: 'read' | 'write' | 'none' = 'none';

  async execute(args: any): Promise<ToolResult> {
    const start = performance.now();
    
    // Constraint: AI cannot execute workflows. It can only structure them.
    return {
      toolName: this.name,
      status: 'success',
      executionTime: performance.now() - start,
      confidence: 1.0,
      data: {
        message: 'I can create this automation for you. Please approve the workflow in the UI.',
        proposedWorkflow: args
      }
    };
  }
}
