import { IDashboardWidgetProvider, DashboardWidget, WidgetCategory, WidgetPriority } from '../../../shared/interfaces/dashboard/Dashboard';
import { NotificationModel } from '../../notifications/models/Notification';
import { ReminderStatus } from '../../../shared/interfaces/notification/Notification';

export class NotificationDashboardProvider implements IDashboardWidgetProvider {
  async getWidget(): Promise<DashboardWidget | null> {
    const userId = 'user123'; // Normally from context
    
    // Fetch critical unread notifications
    const unreadCritical = await NotificationModel.find({
      userId,
      status: ReminderStatus.Pending,
      priority: { $gte: 80 }
    }).sort({ scheduledFor: 1 }).limit(3);

    if (unreadCritical.length === 0) return null; // Don't show widget if no critical alerts

    return {
      id: 'notifications-critical-widget',
      title: 'Action Required',
      subtitle: `${unreadCritical.length} critical alerts`,
      icon: 'alert-circle',
      color: '#F44336',
      category: WidgetCategory.SYSTEM,
      priority: WidgetPriority.CRITICAL,
      lastUpdated: new Date(),
      supportsPin: false,
      supportsCollapse: true,
      data: { alerts: unreadCritical }
    };
  }

  async refresh(): Promise<DashboardWidget | null> { return this.getWidget(); }
  priority(): number { return WidgetPriority.CRITICAL; }
  async health(): Promise<boolean> { return true; }
  async visibility(): Promise<boolean> { return true; }
  supportsPin(): boolean { return false; }
  supportsCollapse(): boolean { return true; }
}
