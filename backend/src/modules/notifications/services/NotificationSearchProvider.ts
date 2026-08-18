import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { NotificationModel } from '../models/Notification';

export class NotificationSearchProvider implements ISearchProvider {
  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const filter: any = {
      title: { $regex: query, $options: 'i' },
      isDeleted: false,
    };
    if (options?.userId) {
      filter.userId = options.userId;
    }
    if (options?.workspaceId && options.workspaceId !== 'default') {
      filter.workspaceId = options.workspaceId;
    }

    const items = await NotificationModel.find(filter).limit(options?.limit || 10);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'Notification',
      title: item.title,
      subtitle: item.description,
      score: 0,
      metadata: {
        entityType: 'Notification',
        entityName: item.title,
        displayTitle: item.title,
        navigation: { screen: 'NotificationCenter', params: { id: item._id } },
        searchText: item.title + ' ' + (item.description || ''),
        keywords: [],
        favorite: false,
        lastUpdated: (item as any).updatedAt || new Date()
      }
    }));
  }

  async suggest(query: string): Promise<string[]> { return []; }
  async index(entityId: string, data: any): Promise<void> {}
  async recent(userId: string): Promise<SearchResult[]> { return []; }
  async reindex(): Promise<void> {}
  async getEntity(entityId: string): Promise<any> { return null; }
  supports(entityType: string): boolean { return entityType === 'Notification'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await NotificationModel.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
