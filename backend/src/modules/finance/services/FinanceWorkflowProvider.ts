import { IWorkflowProvider, IWorkflowAction, ActionCategory, WorkflowContext, WorkflowResult } from '../../../shared/interfaces/workflow/Workflow';

export class FinanceWorkflowProvider implements IWorkflowProvider {
  domain = 'Finance';

  getActions(): IWorkflowAction[] {
    return [
      {
        id: 'create_expense',
        name: 'Create Expense',
        description: 'Logs a new expense transaction',
        category: ActionCategory.Write,
        requiredPermissions: ['finance:write'],
        parametersSchema: { amount: 'number', category: 'string', date: 'string' }
      },
      {
        id: 'generate_report',
        name: 'Generate Report',
        description: 'Generates a financial summary report',
        category: ActionCategory.Compute,
        requiredPermissions: ['finance:read'],
        parametersSchema: { month: 'string' }
      }
    ];
  }

  async executeAction(actionId: string, context: WorkflowContext): Promise<WorkflowResult> {
    const start = performance.now();
    if (actionId === 'create_expense') {
      // Stub: create expense in DB
      return { success: true, executionTimeMs: performance.now() - start, data: { expenseId: 'exp_123' } };
    }
    throw new Error(`Action ${actionId} not implemented`);
  }

  async health(): Promise<boolean> { return true; }
}
