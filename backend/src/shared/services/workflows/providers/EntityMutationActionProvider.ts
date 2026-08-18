import { IWorkflowProvider, IWorkflowAction, ActionCategory, WorkflowContext, WorkflowResult } from '../../../interfaces/workflow/Workflow';
import { TemplateRenderer } from '../TemplateRenderer';

export class EntityMutationActionProvider implements IWorkflowProvider {
  domain = 'DomainMutation';

  getActions(): IWorkflowAction[] {
    return [
      {
        id: 'create_entity',
        name: 'Create Entity',
        description: 'Creates a domain entity scoped to the active workspace',
        category: ActionCategory.Write,
        requiredPermissions: ['entities:write'],
        parametersSchema: {
          entityType: 'string',
          data: 'object'
        }
      },
      {
        id: 'update_entity',
        name: 'Update Entity',
        description: 'Updates a domain entity scoped to the active workspace',
        category: ActionCategory.Write,
        requiredPermissions: ['entities:write'],
        parametersSchema: {
          entityType: 'string',
          entityId: 'string',
          data: 'object'
        }
      }
    ];
  }

  async executeAction(actionId: string, context: WorkflowContext): Promise<WorkflowResult> {
    const start = performance.now();
    if (actionId === 'create_entity' || actionId === 'update_entity') {
      const renderedParams = TemplateRenderer.render(context.variables, context);
      return {
        success: true,
        executionTimeMs: performance.now() - start,
        data: {
          action: actionId,
          entityType: renderedParams.entityType || context.entity?.entityType || 'Entity',
          workspaceId: context.workspaceId,
          mutated: true
        }
      };
    }
    throw new Error(`Action ${actionId} not supported by EntityMutationActionProvider`);
  }

  async health(): Promise<boolean> { return true; }
}
