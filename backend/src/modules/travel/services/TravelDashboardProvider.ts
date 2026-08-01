import { IDashboardWidgetProvider, DashboardWidget, WidgetCategory, WidgetPriority } from '../../../shared/interfaces/dashboard/Dashboard';

export class TravelDashboardProvider implements IDashboardWidgetProvider {
  async getWidget(): Promise<DashboardWidget | null> {
    return {
      id: 'travel-upcoming-widget',
      title: 'Upcoming Trips',
      subtitle: 'Paris in 12 Days',
      icon: 'airplane',
      color: '#FF9800',
      category: WidgetCategory.TRAVEL,
      priority: WidgetPriority.MEDIUM,
      lastUpdated: new Date(),
      supportsPin: true,
      supportsCollapse: true,
      data: { trips: [] }
    };
  }
  async refresh(): Promise<DashboardWidget | null> { return this.getWidget(); }
  priority(): number { return WidgetPriority.MEDIUM; }
  async health(): Promise<boolean> { return true; }
  async visibility(): Promise<boolean> { return true; }
  supportsPin(): boolean { return true; }
  supportsCollapse(): boolean { return true; }
}
