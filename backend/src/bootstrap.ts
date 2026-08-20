import { QueryProfiler } from './core/database/QueryProfiler';
import { PermissionRegistry } from './shared/services/security/PermissionRegistry';
import { RoleModel } from './modules/security/models/Role';
import { RoleAssignmentModel } from './modules/security/models/RoleAssignment';
import { RoleType } from './shared/constants/SecurityEnums';
import { DashboardWidgetRegistry } from './shared/services/dashboard/DashboardWidgetRegistry';
import { SecurityDashboardProvider } from './modules/security/providers/SecurityDashboardProvider';

// AI Registries & Tools
import { ToolRegistry } from './shared/services/ai/registries/ToolRegistry';
import { ContextProviderRegistry } from './shared/services/ai/registries/ContextProviderRegistry';
import { LLMProviderRegistry } from './shared/services/ai/registries/LLMProviderRegistry';
import { SearchTool } from './shared/services/ai/tools/SearchTool';
import { TimelineTool } from './shared/services/ai/tools/TimelineTool';
import { InsightsTool } from './shared/services/ai/tools/InsightsTool';
import { TrendsTool } from './shared/services/ai/tools/TrendsTool';
import { RecommendationsTool } from './shared/services/ai/tools/RecommendationsTool';
import { PersonalizationTool } from './shared/services/ai/tools/PersonalizationTool';
import { SecurityTool } from './shared/services/ai/tools/SecurityTool';
import { SyncTool } from './shared/services/ai/tools/SyncTool';
import { AutomationTool } from './shared/services/ai/tools/AutomationTool';
import { NotificationTool } from './shared/services/ai/tools/NotificationTool';

// Context Providers
import { DashboardContextProvider } from './shared/services/ai/providers/context/DashboardContextProvider';
import { GraphContextProvider } from './shared/services/ai/providers/context/GraphContextProvider';
import { ActivityContextProvider } from './shared/services/ai/providers/context/ActivityContextProvider';
import { IntelligenceContextProvider } from './shared/services/ai/providers/context/IntelligenceContextProvider';
import { PersonalizationContextProvider } from './shared/services/ai/providers/context/PersonalizationContextProvider';
import { FavoritesContextProvider } from './shared/services/ai/providers/context/FavoritesContextProvider';

// Domain Intelligence Providers
import { TravelInsightProvider } from './modules/travel/providers/TravelInsightProvider';
import { VehicleInsightProvider } from './modules/vehicle/providers/VehicleInsightProvider';
import { FinanceInsightProvider } from './modules/finance/providers/FinanceInsightProvider';
import { PersonalInsightProvider } from './modules/personal/providers/PersonalInsightProvider';
import { MemoryInsightProvider } from './modules/memories/providers/MemoryInsightProvider';
import { ProductivityInsightProvider } from './modules/productivity/providers/ProductivityInsightProvider';
import { IntelligenceProviderRegistry } from './shared/services/intelligence/IntelligenceProviderRegistry';

// Workflow Providers & Automation Engine
import { WorkflowProviderRegistry } from './shared/services/workflows/WorkflowProviderRegistry';
import { NotificationActionProvider } from './shared/services/workflows/providers/NotificationActionProvider';
import { ActivityActionProvider } from './shared/services/workflows/providers/ActivityActionProvider';
import { ReminderActionProvider } from './shared/services/workflows/providers/ReminderActionProvider';
import { IntelligenceActionProvider } from './shared/services/workflows/providers/IntelligenceActionProvider';
import { EntityMutationActionProvider } from './shared/services/workflows/providers/EntityMutationActionProvider';
import { TravelWorkflowProvider } from './modules/travel/services/TravelWorkflowProvider';
import { FinanceWorkflowProvider } from './modules/finance/services/FinanceWorkflowProvider';
import { TriggerEngine } from './shared/services/workflows/TriggerEngine';
import { WorkflowSchedulerService } from './shared/services/workflows/WorkflowSchedulerService';

export async function bootstrap() {
  try {
    console.log('Starting bootstrap process...');

    // 0. Initialize Database Query Profiler Hooks
    QueryProfiler.getInstance().initializeMongooseHooks();

    // 1. Register Standard Permissions
    const permissionRegistry = PermissionRegistry.getInstance();
    await permissionRegistry.registerStandardPermissions();
    
    // 2. Create Admin Role
    const adminPermissions = await permissionRegistry.getAllPermissions();
    const adminPermNames = adminPermissions.map((p: any) => p.name);

    await RoleModel.updateOne(
      { name: 'admin', type: RoleType.ADMIN, workspaceId: { $exists: false } } as any,
      { 
        $set: { 
          description: 'System Administrator',
          permissions: adminPermNames,
        }
      },
      { upsert: true }
    );

    const adminRole = await RoleModel.findOne({ name: 'admin' });

    // 3. Assign Admin Role in Dev based on DEV_ADMIN_USER_ID
    if (process.env.NODE_ENV !== 'production' && process.env.DEV_ADMIN_USER_ID && adminRole) {
      await RoleAssignmentModel.updateOne(
        { userId: process.env.DEV_ADMIN_USER_ID, roleId: adminRole._id } as any,
        { $setOnInsert: { userId: process.env.DEV_ADMIN_USER_ID, roleId: adminRole._id } },
        { upsert: true }
      );
      console.log(`Assigned admin role to DEV_ADMIN_USER_ID: ${process.env.DEV_ADMIN_USER_ID}`);
    }

    // 4. Register Dashboard Provider
    const dashboardRegistry = DashboardWidgetRegistry.getInstance();
    dashboardRegistry.register('security-dashboard', new SecurityDashboardProvider());

    // 5. Register AI Tools in ToolRegistry
    const toolRegistry = ToolRegistry.getInstance();
    toolRegistry.register(new SearchTool());
    toolRegistry.register(new TimelineTool());
    toolRegistry.register(new InsightsTool());
    toolRegistry.register(new TrendsTool());
    toolRegistry.register(new RecommendationsTool());
    toolRegistry.register(new PersonalizationTool());
    toolRegistry.register(new SecurityTool());
    toolRegistry.register(new SyncTool());
    toolRegistry.register(new AutomationTool());
    toolRegistry.register(new NotificationTool());
    console.log('All 10 AI Tools registered successfully');

    // 6. Register Context Providers
    const contextRegistry = ContextProviderRegistry.getInstance();
    contextRegistry.register(new DashboardContextProvider());
    contextRegistry.register(new GraphContextProvider());
    contextRegistry.register(new ActivityContextProvider());
    contextRegistry.register(new IntelligenceContextProvider());
    contextRegistry.register(new PersonalizationContextProvider());
    contextRegistry.register(new FavoritesContextProvider());
    console.log('AI Context Providers registered successfully');

    // 7. Initialize LLM Provider Registry
    LLMProviderRegistry.getInstance();
    console.log('LLM Provider Registry initialized');

    // 8. Register Intelligence Providers
    try {
      const intelRegistry = IntelligenceProviderRegistry.getInstance();
      intelRegistry.registerInsightProvider(new TravelInsightProvider());
      intelRegistry.registerInsightProvider(new VehicleInsightProvider());
      intelRegistry.registerInsightProvider(new FinanceInsightProvider());
      intelRegistry.registerInsightProvider(new PersonalInsightProvider());
      intelRegistry.registerInsightProvider(new MemoryInsightProvider());
      intelRegistry.registerInsightProvider(new ProductivityInsightProvider());
      console.log('Intelligence Providers registered successfully');
    } catch (e) {
      console.log('Intelligence Providers error registering:', e);
    }

    // 9. Register Workflow Action Providers
    try {
      const workflowRegistry = WorkflowProviderRegistry.getInstance();
      workflowRegistry.register(new NotificationActionProvider());
      workflowRegistry.register(new ActivityActionProvider());
      workflowRegistry.register(new ReminderActionProvider());
      workflowRegistry.register(new IntelligenceActionProvider());
      workflowRegistry.register(new EntityMutationActionProvider());
      workflowRegistry.register(new TravelWorkflowProvider());
      workflowRegistry.register(new FinanceWorkflowProvider());
      console.log('Workflow Action Providers registered successfully');
    } catch (e) {
      console.log('Workflow Action Providers error registering:', e);
    }

    // 10. Initialize Event-driven and Scheduled Automation Engines
    TriggerEngine.initEventListeners();
    WorkflowSchedulerService.getInstance().start();
    console.log('Automation Trigger Engine and Scheduler initialized');

    // 11. Initialize Notification EventBus Listeners
    const { NotificationFactory } = require('./shared/services/notifications/NotificationFactory');
    NotificationFactory.initializeEventBusListeners();
    console.log('Notification EventBus Listeners initialized');

    // 12. Register Sync Providers
    const { SyncProviderRegistry } = require('./shared/services/sync/SyncProviderRegistry');
    const { TravelSyncProvider } = require('./modules/travel/services/TravelSyncProvider');
    const { FinanceSyncProvider } = require('./modules/finance/services/FinanceSyncProvider');
    const syncRegistry = SyncProviderRegistry.getInstance();
    syncRegistry.register(new TravelSyncProvider());
    syncRegistry.register(new FinanceSyncProvider());
    console.log('Sync Providers registered successfully');

    console.log('Bootstrap completed successfully.');
  } catch (error) {
    console.error('Bootstrap failed:', error);
  }
}
