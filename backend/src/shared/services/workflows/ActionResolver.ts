import { WorkflowProviderRegistry } from './WorkflowProviderRegistry';
import { IWorkflowProvider, IWorkflowAction } from '../../interfaces/workflow/Workflow';

export class ActionResolver {
  static resolveProvider(domain: string): IWorkflowProvider {
    const registry = WorkflowProviderRegistry.getInstance();
    let provider = registry.getProvider(domain);
    if (!provider && (domain === 'EntityMutation' || domain === 'DomainMutation')) {
      provider = registry.getProvider('DomainMutation') || registry.getProvider('EntityMutation');
    }
    if (!provider) throw new Error(`WorkflowProvider for domain '${domain}' not found.`);
    return provider;
  }

  static resolveActionDef(domain: string, actionId: string): IWorkflowAction {
    const provider = this.resolveProvider(domain);
    const action = provider.getActions().find(a => a.id === actionId);
    if (!action) throw new Error(`Action '${actionId}' not found in domain '${domain}'.`);
    return action;
  }
}
