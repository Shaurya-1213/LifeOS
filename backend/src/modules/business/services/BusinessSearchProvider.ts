import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { CompanyRepository } from '../repositories/business.repository';

export class BusinessSearchProvider implements ISearchProvider {
  private compRepo = new CompanyRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const items = await this.compRepo.model.find({
      searchText: { $regex: query, $options: 'i' },
      isDeleted: false
    }).limit(20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'Company',
      title: item.name,
      score: 0,
      metadata: {
        entityType: 'Company',
        entityName: item.name,
        displayTitle: item.name,
        navigation: { screen: 'CompanyDetails', params: { id: item._id } },
        preview: { title: item.name },
        searchText: item.searchText || '',
        keywords: item.aiMetadata?.keywords || [],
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
  supports(entityType: string): boolean { return entityType === 'Business' || entityType === 'Company'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await this.compRepo.model.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
