import { DashboardWidgetRegistry } from './DashboardWidgetRegistry';
import { DashboardResponse, DashboardWidget, DashboardSummary, DashboardAction } from '../../interfaces/dashboard/Dashboard';
import { EventBus } from '../EventBus';

export class DashboardAggregationService {
  async execute(userId: string, forceRefresh: boolean = false): Promise<DashboardResponse> {
    const startTime = performance.now();
    const registry = DashboardWidgetRegistry.getInstance();
    const providers = registry.getProviders();
    const failedProviders: string[] = [];
    const validWidgets: DashboardWidget[] = [];
    
    // Concurrently execute all registered providers, suppressing failures
    await Promise.all(providers.map(async (provider) => {
      try {
        // Check visibility first
        const isVisible = await provider.visibility(userId);
        if (!isVisible) return;

        const widget = forceRefresh ? await provider.refresh() : await provider.getWidget();
        if (widget) {
          validWidgets.push(widget);
          EventBus.getInstance().publish('Dashboard:WidgetLoaded', { widgetId: widget.id });
        }
      } catch (error) {
        console.error('Widget Provider failed', error);
        failedProviders.push(provider.constructor.name);
      }
    }));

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
