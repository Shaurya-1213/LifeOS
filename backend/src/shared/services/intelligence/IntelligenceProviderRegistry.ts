import { 
  IInsightProvider, 
  ITrendProvider, 
  IPatternProvider, 
  IRecommendationProvider, 
  IAnomalyProvider 
} from '../../interfaces/intelligence';

export class IntelligenceProviderRegistry {
  private static instance: IntelligenceProviderRegistry;
  
  private insightProviders: Map<string, IInsightProvider> = new Map();
  private trendProviders: Map<string, ITrendProvider> = new Map();
  private patternProviders: Map<string, IPatternProvider> = new Map();
  private recommendationProviders: Map<string, IRecommendationProvider> = new Map();
  private anomalyProviders: Map<string, IAnomalyProvider> = new Map();

  private constructor() {}

  public static getInstance(): IntelligenceProviderRegistry {
    if (!IntelligenceProviderRegistry.instance) {
      IntelligenceProviderRegistry.instance = new IntelligenceProviderRegistry();
    }
    return IntelligenceProviderRegistry.instance;
  }

  public registerInsightProvider(provider: IInsightProvider): void {
    if (this.insightProviders.has(provider.domain)) {
      console.warn(`[IntelligenceRegistry] Insight provider for domain ${provider.domain} is already registered.`);
      return;
    }
    this.insightProviders.set(provider.domain, provider);
  }

  public registerTrendProvider(provider: ITrendProvider): void {
    if (this.trendProviders.has(provider.domain)) {
      console.warn(`[IntelligenceRegistry] Trend provider for domain ${provider.domain} is already registered.`);
      return;
    }
    this.trendProviders.set(provider.domain, provider);
  }

  public registerPatternProvider(provider: IPatternProvider): void {
    if (this.patternProviders.has(provider.domain)) {
      console.warn(`[IntelligenceRegistry] Pattern provider for domain ${provider.domain} is already registered.`);
      return;
    }
    this.patternProviders.set(provider.domain, provider);
  }

  public registerRecommendationProvider(provider: IRecommendationProvider): void {
    if (this.recommendationProviders.has(provider.domain)) {
      console.warn(`[IntelligenceRegistry] Recommendation provider for domain ${provider.domain} is already registered.`);
      return;
    }
    this.recommendationProviders.set(provider.domain, provider);
  }

  public registerAnomalyProvider(provider: IAnomalyProvider): void {
    if (this.anomalyProviders.has(provider.domain)) {
      console.warn(`[IntelligenceRegistry] Anomaly provider for domain ${provider.domain} is already registered.`);
      return;
    }
    this.anomalyProviders.set(provider.domain, provider);
  }

  public getInsightProviders(): IInsightProvider[] {
    return Array.from(this.insightProviders.values());
  }

  public getTrendProviders(): ITrendProvider[] {
    return Array.from(this.trendProviders.values());
  }

  public getPatternProviders(): IPatternProvider[] {
    return Array.from(this.patternProviders.values());
  }

  public getRecommendationProviders(): IRecommendationProvider[] {
    return Array.from(this.recommendationProviders.values());
  }

  public getAnomalyProviders(): IAnomalyProvider[] {
    return Array.from(this.anomalyProviders.values());
  }

  public async health(): Promise<Record<string, boolean>> {
    const healthStatus: Record<string, boolean> = {};
    const allProviders = [
      ...this.getInsightProviders(),
      ...this.getTrendProviders(),
      ...this.getPatternProviders(),
      ...this.getRecommendationProviders(),
      ...this.getAnomalyProviders()
    ];
    
    // Deduplicate domains for health check
    const uniqueDomains = new Set(allProviders.map(p => p.domain));
    
    for (const domain of uniqueDomains) {
      const provider = allProviders.find(p => p.domain === domain);
      if (provider) {
        try {
          healthStatus[domain] = await provider.health();
        } catch (error) {
          healthStatus[domain] = false;
        }
      }
    }
    
    return healthStatus;
  }
}
