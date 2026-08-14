import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { PaymentRepository } from '../repositories/finance.repository';

export class FinanceSearchProvider implements ISearchProvider {
  private transactionRepo = new PaymentRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    // Exact/Regex Search on searchText
    const items = await this.transactionRepo.findWithLimit({
      reason: { $regex: query, $options: 'i' },
      isDeleted: false
    }, 20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'Transaction',
      title: item.reason,
      score: 0,
      metadata: {
        entityType: 'Transaction',
        entityName: item.reason,
        displayTitle: item.reason,
        navigation: { screen: 'TransactionDetails', params: { id: item._id } },
        preview: { title: item.reason },
        searchText: item.reason || '',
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
  async entityCount(): Promise<number> { return await this.transactionRepo.count({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
