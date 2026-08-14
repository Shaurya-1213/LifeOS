import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { PromisePool } from '../../../utils/PromisePool';

export class ToolExecutor {
  static async executeMany(tools: IAITool[], argsMap: Record<string, any>): Promise<ToolResult[]> {
    const settled = await PromisePool.mapSettled(
      tools,
      async (tool) => {
        const args = argsMap[tool.name] || {};
        return await tool.execute(args);
      },
      { concurrency: 5 }
    );

    const results = settled.map((result, index) => {
      const tool = tools[index];
      if (result.status === 'fulfilled') {
        return result.value;
      } else {
        return {
          toolName: tool.name,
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
}
