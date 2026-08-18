import { IContextProvider } from '../../../../interfaces/ai/AI';
import { InsightModel } from '../../../../../modules/intelligence/models/Insight';
import { RecommendationModel } from '../../../../../modules/intelligence/models/Recommendation';

export class IntelligenceContextProvider implements IContextProvider {
  name = 'Intelligence';
  priority = 90;

  async getContext(userId: string, workspaceId?: string): Promise<any> {
    try {
      const ws = workspaceId || 'default';
      const filter: any = {
        status: 'ACTIVE',
        isDismissed: false
      };
      if (ws !== 'default') filter.workspaceId = ws;
      else filter.workspaceId = { $in: ['default', null, undefined] };

      const [insights, recommendations] = await Promise.all([
        InsightModel.find(filter).sort({ priority: -1, importance: -1 }).limit(5).lean(),
        RecommendationModel.find(filter).sort({ priorityLevel: -1, importance: -1 }).limit(5).lean()
      ]);

      return {
        insights: insights.map(i => ({
          domain: i.sourceDomain,
          title: i.title,
          description: i.description,
          explanation: i.explanation || '',
          priority: i.priority || 3,
          action: i.action
        })),
        recommendations: recommendations.map(r => ({
          domain: r.sourceDomain,
          title: r.title,
          description: r.description,
          explanation: r.explanation || r.reason || '',
          action: r.action,
          priority: r.priorityLevel || 3
        }))
      };
    } catch {
      return { insights: [], recommendations: [] };
    }
  }

  async health(): Promise<boolean> {
    return true;
  }
}
