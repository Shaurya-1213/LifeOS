import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { TransactionRepository } from '../repositories/finance.repository';

export class FinanceSearchProvider implements ISearchProvider {
  private transactionRepo = new TransactionRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    // Exact/Regex Search on searchText
    const items = await this.transactionRepo.model.find({
      searchText: { $regex: query, $options: 'i' },
      isDeleted: false
    }).limit(20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'Transaction',
      title: item.title,
      score: 0,
      metadata: {
        entityType: 'Transaction',
        entityName: item.title,
        displayTitle: item.title,
        navigation: { screen: 'TransactionDetails', params: { id: item._id } },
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
  supports(entityType: string): boolean { return entityType === 'Finance' || entityType === 'Transaction'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await this.transactionRepo.model.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
