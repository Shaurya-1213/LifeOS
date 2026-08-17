import { ILLMProvider } from '../../../interfaces/ai/AI';
import { DevelopmentLLMProvider } from '../providers/DevelopmentLLMProvider';
import { RealLLMProvider } from '../providers/RealLLMProvider';
import { env } from '../../../../config/env';

export class LLMProviderRegistry {
  private static instance: LLMProviderRegistry;
  private providers: Map<string, ILLMProvider> = new Map();
  private defaultProviderId: string = 'development';

  private constructor() {
    // Register built-in providers
    this.register('development', new DevelopmentLLMProvider());
    this.register('real', new RealLLMProvider());
    this.register('openai', new RealLLMProvider());

    // Configure default provider from environment variable
    const configuredProvider = env.AI_PROVIDER?.toLowerCase();
    if (configuredProvider && this.providers.has(configuredProvider)) {
      this.defaultProviderId = configuredProvider;
    } else {
      this.defaultProviderId = 'development';
    }
  }

  public static getInstance(): LLMProviderRegistry {
    if (!LLMProviderRegistry.instance) {
      LLMProviderRegistry.instance = new LLMProviderRegistry();
    }
    return LLMProviderRegistry.instance;
  }

  public register(id: string, provider: ILLMProvider, isDefault: boolean = false): void {
    this.providers.set(id.toLowerCase(), provider);
    if (isDefault) this.defaultProviderId = id.toLowerCase();
  }

  public setDefaultProvider(id: string): void {
    const key = id.toLowerCase();
    if (this.providers.has(key)) {
      this.defaultProviderId = key;
    }
  }

  public getProvider(id?: string): ILLMProvider | undefined {
    const targetId = (id || this.defaultProviderId).toLowerCase();
    return this.providers.get(targetId) || this.providers.get('development');
  }

  public getAllProviders(): { id: string; name: string }[] {
    return Array.from(this.providers.entries()).map(([id, provider]) => ({
      id,
      name: provider.name
    }));
  }
}
