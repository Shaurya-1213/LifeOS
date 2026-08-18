import { IContextProvider } from '../../../../interfaces/ai/AI';
import { ActivityService } from '../../../../../modules/activity/services/ActivityService';

export class ActivityContextProvider implements IContextProvider {
  name = 'Activity';
  priority = 85;

  async getContext(userId: string, workspaceId?: string): Promise<any> {
    try {
      const activities = await ActivityService.getInstance().getFeed(userId, workspaceId, { limit: 15 });
      return activities.map((a: any) => ({
        action: a.action,
        entityType: a.entityType,
        entityId: a.entityId,
        description: a.description,
        timestamp: a.createdAt,
      }));
    } catch {
      return [];
    }
  }

  async health(): Promise<boolean> {
    return true;
  }
}
