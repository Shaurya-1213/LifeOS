import { IWorkflowProvider, IWorkflowAction, ActionCategory, WorkflowContext, WorkflowResult } from '../../../interfaces/workflow/Workflow';
import { IntelligenceEngine } from '../../intelligence/IntelligenceEngine';

export class IntelligenceActionProvider implements IWorkflowProvider {
  domain = 'Intelligence';

  getActions(): IWorkflowAction[] {
    return [
      {
        id: 'refresh_insights',
        name: 'Refresh Intelligence Insights',
        description: 'Refreshes domain pattern detectors and recommendations for the active workspace',
        category: ActionCategory.Compute,
        requiredPermissions: ['intelligence:read'],
        parametersSchema: {}
      }
    ];
  }

  async executeAction(actionId: string, context: WorkflowContext): Promise<WorkflowResult> {
    const start = performance.now();
    if (actionId === 'refresh_insights') {
      const response = await IntelligenceEngine.getInstance().generateIntelligence(context.workspaceId);
      return {
        success: true,
        executionTimeMs: performance.now() - start,
        data: {
          insightCount: response.insights.length,
          recommendationCount: response.recommendations.length
        }
      };
    }
    throw new Error(`Action ${actionId} not supported by IntelligenceActionProvider`);
  }

  async health(): Promise<boolean> { return true; }
}
