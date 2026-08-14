import { IPersonalizationProvider } from '../../interfaces/personalization/index';

export class PersonalizationProviderRegistry {
  private static instance: PersonalizationProviderRegistry;
  private providers: Map<string, IPersonalizationProvider> = new Map();

  private constructor() {}

  public static getInstance(): PersonalizationProviderRegistry {
    if (!PersonalizationProviderRegistry.instance) {
      PersonalizationProviderRegistry.instance = new PersonalizationProviderRegistry();
    }
    return PersonalizationProviderRegistry.instance;
  }

  public register(provider: IPersonalizationProvider): void {
    if (this.providers.has(provider.domain)) {
      console.warn(`PersonalizationProvider already registered for domain: ${provider.domain}`);
      return;
    }
    this.providers.set(provider.domain, provider);
    console.log(`[PersonalizationRegistry] Registered provider: ${provider.domain}`);
  }

  public unregister(domain: string): void {
    this.providers.delete(domain);
  }

  public getProvider(domain: string): IPersonalizationProvider | undefined {
    return this.providers.get(domain);
  }

  public getProviders(): IPersonalizationProvider[] {
    return Array.from(this.providers.values());
  }

  public async health(): Promise<boolean> {
    return true;
  }
}
