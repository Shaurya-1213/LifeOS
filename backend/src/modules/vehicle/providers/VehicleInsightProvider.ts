import { IInsightProvider } from '../../../shared/interfaces/intelligence/Providers';
import { IInsight, InsightType, InsightCategory, InsightSeverity } from '../../../shared/interfaces/intelligence/Insight';
import { Vehicle } from '../models/Vehicle';

export class VehicleInsightProvider implements IInsightProvider {
  domain = 'Vehicle';

  async generateInsights(workspaceId: string): Promise<IInsight[]> {
    const insights: IInsight[] = [];
    try {
      const filter: any = { isDeleted: false, isArchived: { $ne: true } };
      if (workspaceId && workspaceId !== 'default') {
        filter.workspaceId = workspaceId;
      } else {
        filter.workspaceId = { $in: ['default', null, undefined] };
      }

      const vehicles = await Vehicle.find(filter).lean();

      for (const v of vehicles) {
        if (v.currentOdometer && v.currentOdometer > 0) {
          const remainder = v.currentOdometer % 10000;
          if (remainder >= 9000 || remainder <= 500) {
            insights.push({
              id: `ins-vehicle-service-${v._id}`,
              sourceDomain: 'Vehicle',
              type: InsightType.WARNING,
              category: InsightCategory.VEHICLE,
              severity: InsightSeverity.MEDIUM,
              priority: 3,
              title: `Service Due Soon for ${v.name || v.brand}`,
              description: `Vehicle odometer reads ${v.currentOdometer} km, approaching a 10,000 km routine service milestone.`,
              explanation: `Why: Regular maintenance intervals are recommended every 10,000 km. Your current reading is near this interval.`,
              action: 'Log Service',
              status: 'ACTIVE',
              importance: 0.75,
              confidence: 0.9,
              createdAt: new Date(),
              relatedEntities: [{ entityId: v._id.toString(), entityType: 'Vehicle' }],
              navigationMetadata: {
                stack: 'Vehicle',
                screen: 'VehicleDetails',
                params: { id: v._id.toString(), entityType: 'Vehicle', entityId: v._id.toString() }
              }
            });
          }
        }
      }
    } catch (e) {
      console.error('[VehicleInsightProvider] Error generating insights:', e);
    }
    return insights;
  }

  async health(): Promise<boolean> {
    return true;
  }
}
