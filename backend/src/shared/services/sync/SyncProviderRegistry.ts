import { ISyncProvider } from '../../../interfaces/sync/Sync';

export class SyncProviderRegistry {
  private static instance: SyncProviderRegistry;
  private providers: Map<string, ISyncProvider> = new Map();

  private constructor() {}

  public static getInstance(): SyncProviderRegistry {
    if (!SyncProviderRegistry.instance) {
      SyncProviderRegistry.instance = new SyncProviderRegistry();
    }
    return SyncProviderRegistry.instance;
  }

  public register(provider: ISyncProvider): void {
    this.providers.set(provider.domain, provider);
  }

  public getProvider(domain: string): ISyncProvider | undefined {
    return this.providers.get(domain);
  }

  public getAllProviders(): ISyncProvider[] {
    return Array.from(this.providers.values());
  }
}
