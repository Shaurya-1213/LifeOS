import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { MemoryRepository } from '../repositories/memories.repository';

export class MemorySearchProvider implements ISearchProvider {
  private memoryRepo = new MemoryRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const items = await this.memoryRepo.model.find({
      searchText: { $regex: query, $options: 'i' },
      isDeleted: false
    }).limit(20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'Memory',
      title: item.title,
      score: 0,
      metadata: {
        entityType: 'Memory',
        entityName: item.title,
        displayTitle: item.title,
        navigation: { screen: 'MemoryDetails', params: { id: item._id } },
        preview: { title: item.title },
        searchText: item.searchText || '',
        keywords: [],
        favorite: false,
        lastUpdated: item.updatedAt
      }
    }));
  }

  async suggest(query: string): Promise<string[]> { return []; }
  async index(entityId: string, data: any): Promise<void> {}
  async recent(userId: string): Promise<SearchResult[]> { return []; }
  async reindex(): Promise<void> {}
  async getEntity(entityId: string): Promise<any> { return null; }
  supports(entityType: string): boolean { return entityType === 'Memory'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await this.memoryRepo.model.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
