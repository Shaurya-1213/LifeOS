import { IAITool, ToolResult } from '../../../interfaces/ai/AI';

export class ToolExecutor {
  static async executeMany(tools: IAITool[], argsMap: Record<string, any>): Promise<ToolResult[]> {
    const results = await Promise.all(tools.map(async (tool) => {
      const args = argsMap[tool.name] || {};
      try {
        return await tool.execute(args);
      } catch (error: any) {
        return {
          toolName: tool.name,
          status: 'error',
          executionTime: 0,
          confidence: 0,
          data: null,
          errors: [error.message]
        } as ToolResult;
      }
    }));
    return results;
  }
}
