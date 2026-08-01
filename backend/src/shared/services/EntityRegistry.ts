import { ISearchProvider } from '../interfaces/Providers';

export class EntityRegistry {
  private static instance: EntityRegistry;
  private registry = new Map<string, any>();
  private searchProviders = new Map<string, ISearchProvider>();

  private constructor() {}

  static getInstance(): EntityRegistry {
    if (!EntityRegistry.instance) {
      EntityRegistry.instance = new EntityRegistry();
    }
    return EntityRegistry.instance;
  }

  register(name: string, model: any) {
    this.registry.set(name, model);
  }

  unregister(name: string) {
    this.registry.delete(name);
  }

  get(name: string): any {
    return this.registry.get(name);
  }

  getAll(): Map<string, any> {
    return this.registry;
  }

  getByType(type: string): any[] {
    // simplified
    return Array.from(this.registry.values());
  }

  registerSearchProvider(domain: string, provider: ISearchProvider) {
    this.searchProviders.set(domain, provider);
  }

  getSearchProviders(): ISearchProvider[] {
    return Array.from(this.searchProviders.values());
  }
}
