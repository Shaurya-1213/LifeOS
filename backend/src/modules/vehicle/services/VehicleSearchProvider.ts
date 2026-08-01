import { ISearchProvider, SearchResult } from '../../../shared/interfaces/Providers';
import { VehicleRepository } from '../repositories/vehicle.repository';

export class VehicleSearchProvider implements ISearchProvider {
  private vehicleRepo = new VehicleRepository();

  async search(query: string, options?: any): Promise<SearchResult[]> {
    if (!query) return [];
    
    const items = await this.vehicleRepo.model.find({
      searchText: { $regex: query, $options: 'i' },
      isDeleted: false
    }).limit(20);

    return items.map(item => ({
      id: item._id.toString(),
      type: 'Vehicle',
      title: item.name,
      score: 0,
      metadata: {
        entityType: 'Vehicle',
        entityName: item.name,
        displayTitle: `${item.manufacturer} ${item.model} (${item.year})`,
        navigation: { screen: 'VehicleDetails', params: { id: item._id } },
        preview: { title: item.name, subtitle: item.manufacturer },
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
  supports(entityType: string): boolean { return entityType === 'Vehicle'; }
  
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await this.vehicleRepo.model.countDocuments({ isDeleted: false }); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
