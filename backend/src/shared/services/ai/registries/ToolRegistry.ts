import { IAITool } from '../../../interfaces/ai/AI';

export class ToolRegistry {
  private static instance: ToolRegistry;
  private tools: Map<string, IAITool> = new Map();

  private constructor() {}

  public static getInstance(): ToolRegistry {
    if (!ToolRegistry.instance) {
      ToolRegistry.instance = new ToolRegistry();
    }
    return ToolRegistry.instance;
  }

  public register(tool: IAITool): void {
    this.tools.set(tool.name, tool);
  }

  public getTool(name: string): IAITool | undefined {
    return this.tools.get(name);
  }

  public getAllTools(): IAITool[] {
    return Array.from(this.tools.values());
  }
}
