import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { PersonalizationPrivacyService } from '../../personalization/PersonalizationPrivacyService';

export class PersonalizationTool implements IAITool {
  name = 'PersonalizationTool';
  description = 'Retrieves the user\'s safe personalization profile, including domain affinities and explicit preferences. Use this to understand the user\'s context without accessing sensitive data.';
  permissions: 'read' = 'read';
  parametersSchema = {};
  
  schema = {
    type: 'object',
    properties: {
      action: {
        type: 'string',
        enum: ['GET_CONTEXT'],
        description: 'The action to perform'
      }
    },
    required: ['action']
  };

  async execute(params: any, context?: any): Promise<ToolResult> {
    const workspaceId = context?.workspaceId;
    const userId = context?.userId;
    const start = Date.now();
    
    // Use the privacy boundary. NEVER query BehaviorSignal directly!
    const pContext = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);
    
    return {
      toolName: this.name,
      status: 'success',
      executionTime: Date.now() - start,
      confidence: 1.0,
      data: pContext
    };
  }
}
