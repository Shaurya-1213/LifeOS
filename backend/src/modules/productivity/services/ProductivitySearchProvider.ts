import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { TaskRepository } from '../repositories/productivity.repository';

export class ProductivitySearchProvider implements ISearchProvider {
  private taskRepo = new TaskRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const items = await this.taskRepo.model.find({
      searchText: { $regex: query, $options: 'i' },
      isDeleted: false
    }).limit(20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'Task',
      title: item.title,
      score: 0,
      metadata: {
        entityType: 'Task',
        entityName: item.title,
        displayTitle: item.title,
        navigation: { screen: 'TaskDetails', params: { id: item._id } },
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
  supports(entityType: string): boolean { return entityType === 'Productivity' || entityType === 'Task'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await this.taskRepo.model.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
