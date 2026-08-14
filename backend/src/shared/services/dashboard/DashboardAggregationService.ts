import { DashboardWidgetRegistry } from './DashboardWidgetRegistry';
import { DashboardResponse, DashboardWidget, DashboardSummary, DashboardAction } from '../../interfaces/dashboard/Dashboard';
import { EventBus } from '../EventBus';
import { PromisePool } from '../../utils/PromisePool';

export class DashboardAggregationService {
  async execute(userId: string, forceRefresh: boolean = false): Promise<DashboardResponse> {
    const startTime = performance.now();
    const registry = DashboardWidgetRegistry.getInstance();
    const providers = registry.getProviders();
    const failedProviders: string[] = [];
    const validWidgets: DashboardWidget[] = [];
    
    // Concurrently execute all registered providers, suppressing failures
    const results = await PromisePool.mapSettled(providers, async (provider) => {
      // Check visibility first
      const isVisible = await provider.visibility(userId);
      if (!isVisible) return null;

      const widget = forceRefresh ? await provider.refresh() : await provider.getWidget();
      if (widget) {
        EventBus.getInstance().publish('Dashboard:WidgetLoaded', { widgetId: widget.id });
      }
      return widget;
    }, { concurrency: 5 });

    results.forEach((result, index) => {
      const provider = providers[index];
      if (result.status === 'fulfilled') {
        if (result.value) {
          validWidgets.push(result.value);
        }
      } else {
        failedProviders.push(provider.constructor.name);
      }
    });

    // Sort by priority descending
    validWidgets.sort((a, b) => b.priority - a.priority);

    const summary: DashboardSummary = {
      activeWidgets: validWidgets.length,
      criticalAlerts: validWidgets.filter(w => w.priority >= 80).length,
      lastSync: new Date()
    };

    const quickActions: DashboardAction[] = [
      { label: 'New Task', actionType: 'navigate', payload: { screen: 'TaskCreate' } },
      { label: 'Add Expense', actionType: 'navigate', payload: { screen: 'TransactionCreate' } }
    ];

    const executionTime = performance.now() - startTime;

    return {
      summary,
      widgets: validWidgets,
      timeline: [], // Will merge with TimelineAggregationService in future
      quickActions,
      notifications: [],
      recentSearches: [],
      suggestions: [],
      metadata: {},
      performance: {
        executionTime,
        providerCount: providers.length,
        failedProviders
      }
    };
  }
}
