import { IDashboardWidgetProvider, DashboardWidget, WidgetCategory, WidgetPriority } from '../../../shared/interfaces/dashboard/Dashboard';

export class ProductivityDashboardProvider implements IDashboardWidgetProvider {
  async getWidget(): Promise<DashboardWidget | null> {
    return {
      id: 'productivity-tasks-widget',
      title: "Today's Tasks",
      subtitle: '3 Remaining',
      icon: 'checkbox-outline',
      color: '#2196F3',
      category: WidgetCategory.PRODUCTIVITY,
      priority: WidgetPriority.CRITICAL,
      lastUpdated: new Date(),
      supportsPin: true,
      supportsCollapse: true,
      data: {
        tasks: [
          { id: '1', title: 'Buy groceries', completed: false },
          { id: '2', title: 'Finish report', completed: false }
        ]
      }
    };
  }

  async refresh(): Promise<DashboardWidget | null> { return this.getWidget(); }
  priority(): number { return WidgetPriority.CRITICAL; }
  async health(): Promise<boolean> { return true; }
  async visibility(userId: string): Promise<boolean> { return true; }
  supportsPin(): boolean { return true; }
  supportsCollapse(): boolean { return true; }
}
