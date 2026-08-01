import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { DocumentRepository } from '../repositories/document.repository';

export class DocumentsSearchProvider implements ISearchProvider {
  private docRepo = new DocumentRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const items = await this.docRepo.model.find({
      searchText: { $regex: query, $options: 'i' },
      isDeleted: false
    }).limit(20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'Document',
      title: item.title,
      score: 0,
      metadata: {
        entityType: 'Document',
        entityName: item.title,
        displayTitle: item.title,
        navigation: { screen: 'DocumentDetails', params: { id: item._id } },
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
  supports(entityType: string): boolean { return entityType === 'Documents' || entityType === 'Document'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await this.docRepo.model.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
