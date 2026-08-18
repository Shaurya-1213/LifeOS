import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { GraphNodeModel } from '../models/GraphNode';

export class GraphSearchProvider implements ISearchProvider {
  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const filter: any = {
      title: { $regex: query, $options: 'i' },
      searchable: true
    };
    if (options?.userId) {
      filter.userId = options.userId;
    }

    const nodes = await GraphNodeModel.find(filter).limit(options?.limit || 10);

    return nodes.map(node => ({
      id: node.entityId,
      type: node.entityType,
      title: node.title,
      subtitle: node.subtitle,
      score: 1.0,
      metadata: {
        entityType: node.entityType,
        entityName: node.title,
        displayTitle: node.title,
        navigation: { screen: 'GraphNode', deepLink: node.deepLink },
        searchText: node.title,
        keywords: node.labels,
        favorite: node.favorite,
        lastUpdated: node.updatedAt
      }
    }));
  }

  async suggest(query: string): Promise<string[]> { return []; }
  async index(entityId: string, data: any): Promise<void> {}
  async recent(userId: string): Promise<SearchResult[]> { return []; }
  async reindex(): Promise<void> {}
  async getEntity(entityId: string): Promise<any> { return null; }
  supports(entityType: string): boolean { return true; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await GraphNodeModel.countDocuments(); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
