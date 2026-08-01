import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { PersonRepository } from '../repositories/personal.repository';

export class PersonalSearchProvider implements ISearchProvider {
  private personRepo = new PersonRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const items = await this.personRepo.model.find({
      searchText: { $regex: query, $options: 'i' },
      isDeleted: false
    }).limit(20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'Person',
      title: item.firstName,
      score: 0,
      metadata: {
        entityType: 'Person',
        entityName: item.firstName,
        displayTitle: `${item.firstName} ${item.lastName || ''}`.trim(),
        navigation: { screen: 'PersonDetails', params: { id: item._id } },
        preview: { title: item.firstName },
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
  supports(entityType: string): boolean { return entityType === 'Personal' || entityType === 'Person'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await this.personRepo.model.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
