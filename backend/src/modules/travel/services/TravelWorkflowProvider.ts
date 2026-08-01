import { IWorkflowProvider, IWorkflowAction, ActionCategory, WorkflowContext, WorkflowResult } from '../../../shared/interfaces/workflow/Workflow';

export class TravelWorkflowProvider implements IWorkflowProvider {
  domain = 'Travel';

  getActions(): IWorkflowAction[] {
    return [
      {
        id: 'create_trip',
        name: 'Create Trip',
        description: 'Creates a new trip itinerary',
        category: ActionCategory.Write,
        requiredPermissions: ['travel:write'],
        parametersSchema: { destination: 'string', startDate: 'string' }
      }
    ];
  }

  async executeAction(actionId: string, context: WorkflowContext): Promise<WorkflowResult> {
    const start = performance.now();
    if (actionId === 'create_trip') {
      return { success: true, executionTimeMs: performance.now() - start, data: { tripId: 'trip_123' } };
    }
    throw new Error(`Action ${actionId} not implemented`);
  }

  async health(): Promise<boolean> { return true; }
}
