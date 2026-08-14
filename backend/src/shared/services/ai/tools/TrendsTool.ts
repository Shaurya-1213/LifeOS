import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { TrendModel } from '../../../../modules/intelligence/models/Trend';

export class TrendsTool implements IAITool {
  name = 'TrendsTool';
  description = 'Reads intelligence trends for the workspace';
  parametersSchema = {};
  permissions: 'read' = 'read';
  schema = {
    type: 'object',
    properties: {
      limit: {
        type: 'number',
        description: 'Number of items to retrieve (max 20)'
      }
    }
  };

  async execute(params: any, context?: any): Promise<ToolResult> {
    const { limit = 5 } = params;
    const workspaceId = context?.workspaceId;
    const start = Date.now();

    const query: any = {};
    if (workspaceId) query.workspaceId = workspaceId;
    const data = await TrendModel.find(query).sort({ importance: -1 }).limit(Math.min(limit, 20)).lean();
    
    return { toolName: this.name, status: 'success', executionTime: Date.now() - start, confidence: 1.0, data };
  }
}
