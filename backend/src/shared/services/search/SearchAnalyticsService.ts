import { SearchStatisticsModel } from '../../../modules/search/models/SearchStatistics';
import { SearchSessionModel } from '../../../modules/search/models/SearchSession';
import { SearchAnalytics } from '../../interfaces/Search';

export class SearchAnalyticsService {
  static async logSearch(analytics: SearchAnalytics, userId: string): Promise<void> {
    await SearchStatisticsModel.create({
      query: analytics.query,
      normalizedQuery: analytics.normalizedQuery,
      providerCount: analytics.providerCount,
      clickedResult: analytics.clickedResult,
      clickPosition: analytics.clickPosition,
      strategy: analytics.strategy,
      cacheHit: analytics.cacheHit,
      executionTime: analytics.executionTime,
      resultCount: analytics.resultsCount,
      timestamp: analytics.timestamp,
      userId: userId
    });
  }

  static async createSession(sessionId: string, userId: string, device?: string, platform?: string): Promise<void> {
    await SearchSessionModel.create({
      sessionId,
      userId,
      device,
      platform,
      startedAt: new Date()
    });
  }

  static async endSession(sessionId: string): Promise<void> {
    await SearchSessionModel.updateOne(
      { sessionId },
      { endedAt: new Date() }
    );
  }
}
