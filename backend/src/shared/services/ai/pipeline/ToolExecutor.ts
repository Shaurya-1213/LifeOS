import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { PlannedToolExecution } from './ToolPlanner';
import { PromisePool } from '../../../utils/PromisePool';

export class ToolExecutor {
  static async executePlanned(
    planned: PlannedToolExecution[],
    context?: { userId?: string; workspaceId?: string }
  ): Promise<ToolResult[]> {
    const settled = await PromisePool.mapSettled(
      planned,
      async (item) => {
        return await item.tool.execute(item.args, context);
      },
      { concurrency: 5 }
    );

    const results = settled.map((result, index) => {
      const item = planned[index];
      if (result.status === 'fulfilled') {
        return result.value;
      } else {
        return {
          toolName: item.tool.name,
          status: 'error',
          executionTime: 0,
          confidence: 0,
          data: null,
          errors: [result.reason?.message || String(result.reason)]
        } as ToolResult;
      }
    });

    return results;
  }

  // Backwards-compatible executeMany method
  static async executeMany(tools: IAITool[], argsMap: Record<string, any>, context?: any): Promise<ToolResult[]> {
    const planned: PlannedToolExecution[] = tools.map(t => ({
      tool: t,
      args: argsMap[t.name] || {}
    }));
    return this.executePlanned(planned, context);
  }
}
