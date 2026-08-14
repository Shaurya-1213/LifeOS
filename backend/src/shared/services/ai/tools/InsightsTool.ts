import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { IntelligenceQueryService } from '../../intelligence/IntelligenceQueryService';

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
        const data = await IntelligenceQueryService.getInsights(workspaceId, limit);
        return { toolName: this.name, status: 'success', executionTime: Date.now() - start, confidence: 1.0, data };
      }
      
      case 'GET_PATTERNS':
      case 'SUMMARIZE_PATTERNS': {
        const data = await IntelligenceQueryService.getPatterns(workspaceId, limit);
        return { toolName: this.name, status: 'success', executionTime: Date.now() - start, confidence: 1.0, data };
      }
        
      default:
        throw new Error('Invalid InsightsTool action.');
    }
  }
}
