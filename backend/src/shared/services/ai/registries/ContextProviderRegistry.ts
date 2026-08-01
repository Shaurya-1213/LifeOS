import { IContextProvider } from '../../../interfaces/ai/AI';

export class ContextProviderRegistry {
  private static instance: ContextProviderRegistry;
  private providers: Map<string, IContextProvider> = new Map();

  private constructor() {}

  public static getInstance(): ContextProviderRegistry {
    if (!ContextProviderRegistry.instance) {
      ContextProviderRegistry.instance = new ContextProviderRegistry();
    }
    return ContextProviderRegistry.instance;
  }

  public register(provider: IContextProvider): void {
    this.providers.set(provider.name, provider);
  }

  public getAllProviders(): IContextProvider[] {
    return Array.from(this.providers.values()).sort((a, b) => b.priority - a.priority);
  }
}
