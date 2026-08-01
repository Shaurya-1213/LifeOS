import { DashboardWidgetRegistry } from './src/shared/services/dashboard/DashboardWidgetRegistry';
import { FinanceDashboardProvider } from './src/modules/finance/services/FinanceDashboardProvider';
import { ProductivityDashboardProvider } from './src/modules/productivity/services/ProductivityDashboardProvider';
import { TravelDashboardProvider } from './src/modules/travel/services/TravelDashboardProvider';
import { FoodDashboardProvider } from './src/modules/food/services/FoodDashboardProvider';

export function initializeDashboardProviders() {
  const registry = DashboardWidgetRegistry.getInstance();
  registry.register('finance', new FinanceDashboardProvider());
  registry.register('productivity', new ProductivityDashboardProvider());
  registry.register('travel', new TravelDashboardProvider());
  registry.register('food', new FoodDashboardProvider());
}
