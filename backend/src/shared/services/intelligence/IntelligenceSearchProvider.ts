import { ISearchProvider } from '../../interfaces/Providers';
import { SearchResult, SearchOptions } from '../../interfaces/Search';
import { InsightModel } from '../../../modules/intelligence/models/Insight';
import { RecommendationModel } from '../../../modules/intelligence/models/Recommendation';

export class IntelligenceSearchProvider implements ISearchProvider {
  name = 'Intelligence';

  async getEntity() { return null; }
  supports(entityType: string) { return true; }
  async entityCount() { return 0; }
  async lastIndexed() { return new Date(); }

  async suggest() { return []; }
  async index() {}
  async recent() { return []; }
  async reindex() {}
  async health() { return true; }
  async execute() { return []; }

  async search(query: string, options: SearchOptions): Promise<SearchResult[]> {
    const results: SearchResult[] = [];
    const searchRegex = new RegExp(query, 'i');
    
    // Search Insights
    const insights = await InsightModel.find({
      $or: [
        { title: searchRegex },
        { description: searchRegex }
      ],
      isDismissed: false
    }).limit(10).lean();

    insights.forEach(insight => {
      results.push({
        id: `insight-${insight._id}`,
        type: 'Insight',
        relevanceScore: 0,
        metadata: {
          displayTitle: insight.title,
          searchText: `${insight.title} ${insight.description}`
        } as any
      } as any);
    });

    // Search Recommendations
    const recommendations = await RecommendationModel.find({
      $or: [
        { title: searchRegex },
        { description: searchRegex }
      ],
      isDismissed: false
    }).limit(10).lean();

    recommendations.forEach(rec => {
      results.push({
        id: `rec-${rec._id}`,
        type: 'Recommendation',
        relevanceScore: 0,
        metadata: {
          displayTitle: rec.title,
          searchText: `${rec.title} ${rec.description}`
        } as any
      } as any);
    });

    return results;
  }
}
