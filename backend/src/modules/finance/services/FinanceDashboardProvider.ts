import { IDashboardWidgetProvider, DashboardWidget, WidgetCategory, WidgetPriority } from '../../../shared/interfaces/dashboard/Dashboard';

export class FinanceDashboardProvider implements IDashboardWidgetProvider {
  async getWidget(): Promise<DashboardWidget | null> {
    return {
      id: 'finance-summary-widget',
      title: 'Spending Summary',
      subtitle: 'This Month',
      icon: 'wallet',
      color: '#4CAF50',
      category: WidgetCategory.FINANCE,
      priority: WidgetPriority.HIGH,
      lastUpdated: new Date(),
      supportsPin: true,
      supportsCollapse: true,
      data: {
        totalSpent: 1250.00,
        budget: 2000.00,
        currency: 'USD'
      }
    };
  }

  async refresh(): Promise<DashboardWidget | null> {
    return this.getWidget();
  }

  priority(): number { return WidgetPriority.HIGH; }
  async health(): Promise<boolean> { return true; }
  async visibility(userId: string): Promise<boolean> { return true; }
  supportsPin(): boolean { return true; }
  supportsCollapse(): boolean { return true; }
}
