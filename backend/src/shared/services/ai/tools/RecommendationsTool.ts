import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { IntelligenceQueryService } from '../../intelligence/IntelligenceQueryService';

export class RecommendationsTool implements IAITool {
  name = 'RecommendationsTool';
  description = 'Reads intelligence recommendations for the workspace';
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

    const data = await IntelligenceQueryService.getRecommendations(workspaceId, limit);
    
    return { toolName: this.name, status: 'success', executionTime: Date.now() - start, confidence: 1.0, data };
  }
}
