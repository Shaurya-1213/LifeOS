import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { FoodItemRepository } from '../repositories/food.repository';

export class FoodSearchProvider implements ISearchProvider {
  private foodRepo = new FoodItemRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const items = await this.foodRepo.model.find({
      searchText: { $regex: query, $options: 'i' },
      isDeleted: false
    }).limit(20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'FoodItem',
      title: item.name,
      score: 0,
      metadata: {
        entityType: 'FoodItem',
        entityName: item.name,
        displayTitle: item.name,
        navigation: { screen: 'FoodDetails', params: { id: item._id } },
        preview: { title: item.name },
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
  supports(entityType: string): boolean { return entityType === 'Food' || entityType === 'FoodItem'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await this.foodRepo.model.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
