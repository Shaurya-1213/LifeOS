import { InsightModel } from '../../../modules/intelligence/models/Insight';
import { TrendModel } from '../../../modules/intelligence/models/Trend';
import { PatternModel } from '../../../modules/intelligence/models/Pattern';
import { RecommendationModel } from '../../../modules/intelligence/models/Recommendation';

export class IntelligenceQueryService {
  static async getInsights(workspaceId: string, limit: number = 5) {
    const query: any = { isDismissed: false };
    if (workspaceId) query.workspaceId = workspaceId;
    return InsightModel.find(query).sort({ importance: -1 }).limit(Math.min(limit, 20)).lean();
  }

  static async getPatterns(workspaceId: string, limit: number = 5) {
    const query: any = {};
    if (workspaceId) query.workspaceId = workspaceId;
    return PatternModel.find(query).sort({ importance: -1 }).limit(Math.min(limit, 20)).lean();
  }

  static async getTrends(workspaceId: string, limit: number = 5) {
    const query: any = {};
    if (workspaceId) query.workspaceId = workspaceId;
    return TrendModel.find(query).sort({ importance: -1 }).limit(Math.min(limit, 20)).lean();
  }

  static async getRecommendations(workspaceId: string, limit: number = 5) {
    const query: any = { isDismissed: false };
    if (workspaceId) query.workspaceId = workspaceId;
    return RecommendationModel.find(query).sort({ importance: -1 }).limit(Math.min(limit, 20)).lean();
  }
}
