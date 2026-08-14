import { ITimelineProvider, ITimelineEventData } from '../../../shared/interfaces/timeline/Timeline';
import { IntelligenceSnapshotModel } from '../../../modules/intelligence/models/IntelligenceSnapshot';

export class IntelligenceTimelineProvider implements ITimelineProvider {
  name = 'Intelligence';
  domain = 'Intelligence' as any;

  async health() { return true; }

  async getTimelineEvents(workspaceId: string, since?: Date): Promise<ITimelineEventData[]> {
    const query: any = { workspaceId };
    if (since) {
      query.timestamp = { $gte: since };
    }

    const snapshots = await IntelligenceSnapshotModel.find(query).lean();

    return snapshots.map(snapshot => ({
      workspaceId,
      eventId: snapshot._id.toString(),
      entityType: "IntelligenceSnapshot",
      entityId: snapshot._id.toString(),
      provider: "Intelligence" as any,
      category: "intelligence" as any,
      visibility: "PRIVATE" as any,
      domain: this.domain,
      eventType: 'SYSTEM' as any,
      title: 'Intelligence Refreshed',
      description: `AI generated ${snapshot.insightIds.length} insights, ${snapshot.trendIds.length} trends, and ${snapshot.recommendationIds.length} recommendations.`,
      timestamp: snapshot.timestamp,
      occurredAt: snapshot.timestamp,
      importance: 0.5 as any,
      sourceId: snapshot._id.toString(),
      metadata: {
        insightCount: snapshot.insightIds.length,
        trendCount: snapshot.trendIds.length,
        recommendationCount: snapshot.recommendationIds.length
      }
    }));
  }
}
