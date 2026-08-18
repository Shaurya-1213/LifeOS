import { IInsightProvider } from '../../../shared/interfaces/intelligence/Providers';
import { IInsight, InsightType, InsightCategory, InsightSeverity } from '../../../shared/interfaces/intelligence/Insight';
import { Trip } from '../models/Trip';

export class TravelInsightProvider implements IInsightProvider {
  domain = 'Travel';

  async generateInsights(workspaceId: string): Promise<IInsight[]> {
    const insights: IInsight[] = [];
    try {
      const filter: any = { isDeleted: false, isArchived: { $ne: true } };
      if (workspaceId && workspaceId !== 'default') {
        filter.workspaceId = workspaceId;
      } else {
        filter.workspaceId = { $in: ['default', null, undefined] };
      }

      const trips = await Trip.find(filter).lean();
      const now = new Date();
      const twoWeeksAhead = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
      const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);

      for (const trip of trips) {
        // Pattern 1: Upcoming trip with no places/itinerary planned
        if (trip.startDate && new Date(trip.startDate) >= yesterday && new Date(trip.startDate) <= twoWeeksAhead) {
          const hasPlaces = trip.places && trip.places.length > 0;
          if (!hasPlaces) {
            insights.push({
              id: `ins-travel-itinerary-${trip._id}`,
              sourceDomain: 'Travel',
              type: InsightType.WARNING,
              category: InsightCategory.TRAVEL,
              severity: InsightSeverity.HIGH,
              priority: 4,
              title: `Complete Itinerary for ${trip.title}`,
              description: `Your trip "${trip.title}" starts in less than 7 days, but no activities or places are planned yet.`,
              explanation: `Why: LifeOS detected that "${trip.title}" is scheduled to begin on ${new Date(trip.startDate).toLocaleDateString()}, but the itinerary currently contains 0 destinations.`,
              action: 'Plan Trip',
              status: 'ACTIVE',
              importance: 0.85,
              confidence: 0.95,
              createdAt: new Date(),
              relatedEntities: [{ entityId: trip._id.toString(), entityType: 'Trip' }],
              navigationMetadata: {
                stack: 'Travel',
                screen: 'TripDetails',
                params: { id: trip._id.toString(), entityType: 'Trip', entityId: trip._id.toString() }
              }
            });
          }
        }
      }
    } catch (e) {
      console.error('[TravelInsightProvider] Error generating insights:', e);
    }
    return insights;
  }

  async health(): Promise<boolean> {
    return true;
  }
}
