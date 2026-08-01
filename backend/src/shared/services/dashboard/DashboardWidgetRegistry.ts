import { IDashboardWidgetProvider } from '../../interfaces/dashboard/Dashboard';

export class DashboardWidgetRegistry {
  private static instance: DashboardWidgetRegistry;
  private providers: Map<string, IDashboardWidgetProvider> = new Map();

  private constructor() {}

  public static getInstance(): DashboardWidgetRegistry {
    if (!DashboardWidgetRegistry.instance) {
      DashboardWidgetRegistry.instance = new DashboardWidgetRegistry();
    }
    return DashboardWidgetRegistry.instance;
  }

  public register(id: string, provider: IDashboardWidgetProvider): void {
    this.providers.set(id, provider);
  }

  public unregister(id: string): void {
    this.providers.delete(id);
  }

  public getProviders(): IDashboardWidgetProvider[] {
    return Array.from(this.providers.values());
  }

  public getProvider(id: string): IDashboardWidgetProvider | undefined {
    return this.providers.get(id);
  }

  public async health(): Promise<Record<string, boolean>> {
    const healthStats: Record<string, boolean> = {};
    for (const [id, provider] of this.providers.entries()) {
      try {
        healthStats[id] = await provider.health();
      } catch (error) {
        healthStats[id] = false;
      }
    }
    return healthStats;
  }
}
