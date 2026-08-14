import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { InsightModel } from '../../../../modules/intelligence/models/Insight';
import { PatternModel } from '../../../../modules/intelligence/models/Pattern';

export class InsightsTool implements IAITool {
  name = 'InsightsTool';
  description = 'Reads intelligence insights and patterns for the workspace';
  parametersSchema = {};
  permissions: 'read' = 'read';
  schema = {
    type: 'object',
    properties: {
      action: {
        type: 'string',
        enum: ['GET_INSIGHTS', 'GET_PATTERNS', 'SUMMARIZE_PATTERNS'],
        description: 'The action to perform'
      },
      limit: {
        type: 'number',
        description: 'Number of items to retrieve (max 20)'
      }
    },
    required: ['action']
  };

  async execute(params: any, context?: any): Promise<ToolResult> {
    const { action, limit = 5 } = params;
    const workspaceId = context?.workspaceId;
    const start = Date.now();

    switch (action) {
      case 'GET_INSIGHTS': {
        const query: any = { isDismissed: false };
        if (workspaceId) query.workspaceId = workspaceId;
        const data = await InsightModel.find(query).sort({ importance: -1 }).limit(Math.min(limit, 20)).lean();
        return { toolName: this.name, status: 'success', executionTime: Date.now() - start, confidence: 1.0, data };
      }
      
      case 'GET_PATTERNS':
      case 'SUMMARIZE_PATTERNS': {
        const query: any = {};
        if (workspaceId) query.workspaceId = workspaceId;
        const data = await PatternModel.find(query).sort({ importance: -1 }).limit(Math.min(limit, 20)).lean();
        return { toolName: this.name, status: 'success', executionTime: Date.now() - start, confidence: 1.0, data };
      }
        
      default:
        throw new Error('Invalid InsightsTool action.');
    }
  }
}
