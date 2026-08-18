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
    try {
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
          title: insight.title,
          subtitle: insight.description,
          score: 1.0,
          metadata: {
            entityType: 'Insight',
            entityName: insight.title,
            displayTitle: insight.title,
            displaySubtitle: insight.description,
            navigation: (insight as any).navigationMetadata || { screen: 'Intelligence' },
            searchText: `${insight.title} ${insight.description}`,
            keywords: [],
            favorite: false,
            lastUpdated: new Date()
          }
        });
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
          title: rec.title,
          subtitle: rec.description,
          score: 1.0,
          metadata: {
            entityType: 'Recommendation',
            entityName: rec.title,
            displayTitle: rec.title,
            displaySubtitle: rec.description,
            navigation: (rec as any).navigationMetadata || { screen: 'Intelligence' },
            searchText: `${rec.title} ${rec.description}`,
            keywords: [],
            favorite: false,
            lastUpdated: new Date()
          }
        });
      });
    } catch (e) {
      console.error('[IntelligenceSearchProvider] Search error:', e);
    }

    return results;
  }
}
