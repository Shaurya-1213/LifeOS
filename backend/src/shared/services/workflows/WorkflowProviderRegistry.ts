import { IWorkflowProvider } from '../../../interfaces/workflow/Workflow';

export class WorkflowProviderRegistry {
  private static instance: WorkflowProviderRegistry;
  private providers: Map<string, IWorkflowProvider> = new Map();

  private constructor() {}

  public static getInstance(): WorkflowProviderRegistry {
    if (!WorkflowProviderRegistry.instance) {
      WorkflowProviderRegistry.instance = new WorkflowProviderRegistry();
    }
    return WorkflowProviderRegistry.instance;
  }

  public register(provider: IWorkflowProvider): void {
    this.providers.set(provider.domain, provider);
  }

  public getProvider(domain: string): IWorkflowProvider | undefined {
    return this.providers.get(domain);
  }

  public getAllProviders(): IWorkflowProvider[] {
    return Array.from(this.providers.values());
  }
}
