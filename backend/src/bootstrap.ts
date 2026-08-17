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

export async function bootstrap() {
  try {
    console.log('Starting bootstrap process...');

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
    console.log('AI Context Providers registered successfully');

    // 7. Initialize LLM Provider Registry
    LLMProviderRegistry.getInstance();
    console.log('LLM Provider Registry initialized');

    // 8. Register Intelligence Providers if available
    try {
      const { IntelligenceProviderRegistry } = require('./shared/services/intelligence/IntelligenceProviderRegistry');
      const registry = IntelligenceProviderRegistry.getInstance();
      
      const providerModules = [
        './modules/finance/providers/FinanceInsightProvider',
        './modules/productivity/providers/ProductivityInsightProvider',
        './modules/personal/providers/PersonalInsightProvider',
        './modules/memories/providers/MemoryInsightProvider',
        './modules/travel/providers/TravelInsightProvider',
        './modules/vehicle/providers/VehicleInsightProvider',
        './modules/documents/providers/DocumentsInsightProvider',
        './modules/business/providers/BusinessInsightProvider',
        './modules/entertainment/providers/EntertainmentInsightProvider',
        './modules/food/providers/FoodInsightProvider',
        './modules/notifications/providers/NotificationInsightProvider'
      ];

      for (const modPath of providerModules) {
        try {
          const mod = require(modPath);
          const ProviderClass = Object.values(mod)[0] as any;
          if (ProviderClass) {
            const instance = new ProviderClass();
            if (instance.domain) {
              registry.registerInsightProvider(instance);
            }
          }
        } catch {
          // Skip unbuilt provider stubs
        }
      }
      console.log('Intelligence Providers registered successfully');
    } catch (e) {
      console.log('Intelligence Providers error registering:', e);
    }

    // 9. Initialize Notification EventBus Listeners
    const { NotificationFactory } = require('./shared/services/notifications/NotificationFactory');
    NotificationFactory.initializeEventBusListeners();
    console.log('Notification EventBus Listeners initialized');

    console.log('Bootstrap completed successfully.');
  } catch (error) {
    console.error('Bootstrap failed:', error);
  }
}
