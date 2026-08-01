import { IGraphProvider } from '../../interfaces/graph/Graph';

export class GraphProviderRegistry {
  private static instance: GraphProviderRegistry;
  private providers: Map<string, IGraphProvider> = new Map();

  private constructor() {}

  public static getInstance(): GraphProviderRegistry {
    if (!GraphProviderRegistry.instance) {
      GraphProviderRegistry.instance = new GraphProviderRegistry();
    }
    return GraphProviderRegistry.instance;
  }

  public register(id: string, provider: IGraphProvider): void {
    this.providers.set(id, provider);
  }

  public unregister(id: string): void {
    this.providers.delete(id);
  }

  public getProviders(): IGraphProvider[] {
    return Array.from(this.providers.values());
  }
}
