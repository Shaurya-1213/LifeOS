import { NotificationAction } from '../../interfaces/notification/Notification';
import { PersonalizationPrivacyService } from './PersonalizationPrivacyService';

export class NotificationPersonalizationService {
  
  public static async personalizeNotifications(workspaceId: string, userId: string | undefined, notifications: any[]): Promise<any[]> {
    const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);
    
    return notifications.sort((a, b) => {
      // 1. Never suppress or reorder critical alerts
      if (a.priority === 'CRITICAL') return -1;
      if (b.priority === 'CRITICAL') return 1;

      if (a.priority === 'HIGH' && b.priority !== 'HIGH') return -1;
      if (a.priority !== 'HIGH' && b.priority === 'HIGH') return 1;

      // 2. Domain affinity ranking for normal/low priority
      const aAffinity = context.domainAffinities.find((af: any) => af.domain === a.category.toLowerCase())?.score || 0;
      const bAffinity = context.domainAffinities.find((af: any) => af.domain === b.category.toLowerCase())?.score || 0;
      
      return bAffinity - aAffinity;
    });
  }
}
