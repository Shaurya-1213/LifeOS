import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { MediaItemRepository } from '../repositories/entertainment.repository';

export class EntertainmentSearchProvider implements ISearchProvider {
  private mediaRepo = new MediaItemRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const items = await this.mediaRepo.model.find({
      searchText: { $regex: query, $options: 'i' },
      isDeleted: false
    }).limit(20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'MediaItem',
      title: item.title,
      score: 0,
      metadata: {
        entityType: 'MediaItem',
        entityName: item.title,
        displayTitle: item.title,
        navigation: { screen: 'MediaDetails', params: { id: item._id } },
        preview: { title: item.title },
        searchText: item.searchText || '',
        keywords: item.aiMetadata?.keywords || [],
        favorite: item.favorite || false,
        lastUpdated: item.updatedAt
      }
    }));
  }

  async suggest(query: string): Promise<string[]> { return []; }
  async index(entityId: string, data: any): Promise<void> {}
  async recent(userId: string): Promise<SearchResult[]> { return []; }
  async reindex(): Promise<void> {}
  async getEntity(entityId: string): Promise<any> { return null; }
  supports(entityType: string): boolean { return entityType === 'Entertainment' || entityType === 'MediaItem'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await this.mediaRepo.model.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
