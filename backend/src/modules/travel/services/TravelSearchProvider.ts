import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { TripRepository } from '../repositories/travel.repository';

export class TravelSearchProvider implements ISearchProvider {
  private tripRepo = new TripRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const items = await this.tripRepo.model.find({
      searchText: { $regex: query, $options: 'i' },
      isDeleted: false
    }).limit(20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'Trip',
      title: item.title,
      score: 0,
      metadata: {
        entityType: 'Trip',
        entityName: item.title,
        displayTitle: item.title,
        navigation: { screen: 'TripDetails', params: { id: item._id } },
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
  supports(entityType: string): boolean { return entityType === 'Travel' || entityType === 'Trip'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await this.tripRepo.model.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
