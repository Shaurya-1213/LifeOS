import { IDashboardWidgetProvider, DashboardWidget, WidgetCategory, WidgetPriority } from '../../../shared/interfaces/dashboard/Dashboard';
import { securityHealthService } from '../../../shared/services/security/SecurityHealthService';
import { AuditLogModel } from '../models/AuditLog';
import { AuditSeverity } from '../../../shared/constants/SecurityEnums';

export class SecurityDashboardProvider implements IDashboardWidgetProvider {
  async getWidget(): Promise<DashboardWidget | null> {
    const health = await securityHealthService.getHealthStatus();
    
    let subtitle = 'Security Health Normal';
    if (health.unresolvedAlerts > 0) subtitle = `${health.unresolvedAlerts} Unresolved Alerts`;

    return {
      id: 'security-health-widget',
      title: 'Security Health',
      subtitle: subtitle,
      category: WidgetCategory.SYSTEM,
      priority: WidgetPriority.MEDIUM,
      lastUpdated: new Date(),
      supportsPin: true,
      supportsCollapse: true,
      data: health
    };
  }

  async refresh(): Promise<DashboardWidget | null> {
    return this.getWidget();
  }

  priority(): number {
    return WidgetPriority.MEDIUM;
  }

  async health(): Promise<boolean> {
    return true;
  }

  async visibility(userId: string): Promise<boolean> {
    return true; // You can add admin check here if needed
  }

  supportsPin(): boolean {
    return true;
  }

  supportsCollapse(): boolean {
    return true;
  }
}
