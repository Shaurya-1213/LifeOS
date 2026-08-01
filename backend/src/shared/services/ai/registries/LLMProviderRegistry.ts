import { ILLMProvider } from '../../../interfaces/ai/AI';

export class LLMProviderRegistry {
  private static instance: LLMProviderRegistry;
  private providers: Map<string, ILLMProvider> = new Map();
  private defaultProviderId: string = 'development';

  private constructor() {}

  public static getInstance(): LLMProviderRegistry {
    if (!LLMProviderRegistry.instance) {
      LLMProviderRegistry.instance = new LLMProviderRegistry();
    }
    return LLMProviderRegistry.instance;
  }

  public register(id: string, provider: ILLMProvider, isDefault: boolean = false): void {
    this.providers.set(id, provider);
    if (isDefault) this.defaultProviderId = id;
  }

  public getProvider(id?: string): ILLMProvider | undefined {
    return this.providers.get(id || this.defaultProviderId);
  }
}
