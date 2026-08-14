import { DashboardWidget } from '../../interfaces/dashboard/Dashboard';
import { PersonalizationPrivacyService } from './PersonalizationPrivacyService';

export class DashboardPersonalizationService {
  
  public static async personalizeWidgets(workspaceId: string, userId: string | undefined, widgets: DashboardWidget[]): Promise<DashboardWidget[]> {
    const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);
    
    // Sort widgets conceptually based on affinity, while preserving critical widgets
    return widgets.sort((a, b) => {
      // 1. Critical system widgets always come first (assumed weight or system flag)
      if (a.id === 'security-dashboard' || a.id.includes('system')) return -1;
      if (b.id === 'security-dashboard' || b.id.includes('system')) return 1;

      // 2. User pinned preferences from context
      const pinned = context.dashboardPreferences?.pinnedWidgets || [];
      const aPinned = pinned.includes(a.id);
      const bPinned = pinned.includes(b.id);
      if (aPinned && !bPinned) return -1;
      if (!aPinned && bPinned) return 1;

      // 3. Domain Affinity
      const aAffinity = context.domainAffinities.find((af: any) => af.domain === a.id.toLowerCase())?.score || 0;
      const bAffinity = context.domainAffinities.find((af: any) => af.domain === b.id.toLowerCase())?.score || 0;
      
      return bAffinity - aAffinity;
    });
  }
}
