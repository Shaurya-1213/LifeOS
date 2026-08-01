import { IDashboardWidgetProvider, DashboardWidget, WidgetCategory, WidgetPriority } from '../../../shared/interfaces/dashboard/Dashboard';

export class FoodDashboardProvider implements IDashboardWidgetProvider {
  async getWidget(): Promise<DashboardWidget | null> {
    return {
      id: 'food-wishlist-widget',
      title: 'Food Wishlist',
      subtitle: '4 Restaurants Nearby',
      icon: 'restaurant',
      color: '#E91E63',
      category: WidgetCategory.FOOD,
      priority: WidgetPriority.LOW,
      lastUpdated: new Date(),
      supportsPin: true,
      supportsCollapse: true,
      data: { places: [] }
    };
  }
  async refresh(): Promise<DashboardWidget | null> { return this.getWidget(); }
  priority(): number { return WidgetPriority.LOW; }
  async health(): Promise<boolean> { return true; }
  async visibility(): Promise<boolean> { return true; }
  supportsPin(): boolean { return true; }
  supportsCollapse(): boolean { return true; }
}
