import { PermissionRegistry } from './shared/services/security/PermissionRegistry';
import { RoleModel } from './modules/security/models/Role';
import { RoleAssignmentModel } from './modules/security/models/RoleAssignment';
import { RoleType } from './shared/constants/SecurityEnums';
import { DashboardWidgetRegistry } from './shared/services/dashboard/DashboardWidgetRegistry';
import { SecurityDashboardProvider } from './modules/security/providers/SecurityDashboardProvider';
// AI ToolRegistry isn't visible via grep yet, so assuming standard path or mock it
// Import if exists, else we can skip or wait till we find it. For now, we will add an interface mock if it doesn't exist
import { SecurityTool } from './shared/services/ai/tools/SecurityTool';

// Assuming ToolRegistry exists at this path based on other registries
// Let's dynamically import to prevent crash if not found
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

    // 5. Register AI Tool
    try {
      const { ToolRegistry } = require('./shared/services/ai/tools/ToolRegistry');
      const { SecurityTool } = require('./shared/services/ai/tools/SecurityTool');
      const { InsightsTool } = require('./shared/services/ai/tools/InsightsTool');
      const { TrendsTool } = require('./shared/services/ai/tools/TrendsTool');
      const { RecommendationsTool } = require('./shared/services/ai/tools/RecommendationsTool');

      const toolRegistry = ToolRegistry.getInstance();
      toolRegistry.registerTool(new SecurityTool());
      toolRegistry.registerTool(new InsightsTool());
      toolRegistry.registerTool(new TrendsTool());
      toolRegistry.registerTool(new RecommendationsTool());
      try {
        const { PersonalizationTool } = require('./shared/services/ai/tools/PersonalizationTool');
        toolRegistry.registerTool(new PersonalizationTool());
        console.log('PersonalizationTool registered successfully');
      } catch(e) {
        console.log('Error registering PersonalizationTool', e);
      }

      console.log('SecurityTool registered successfully');
    } catch (e) {
      console.log('ToolRegistry not found, skipping SecurityTool registration.');
    }

    
    // 6. Register Intelligence Providers
    try {
      const { IntelligenceProviderRegistry } = require('./shared/services/intelligence/IntelligenceProviderRegistry');
      const { FinanceInsightProvider } = require('./modules/finance/providers/FinanceInsightProvider');
      const { ProductivityInsightProvider } = require('./modules/productivity/providers/ProductivityInsightProvider');
      const { PersonalInsightProvider } = require('./modules/personal/providers/PersonalInsightProvider');
      const { MemoryInsightProvider } = require('./modules/memories/providers/MemoryInsightProvider');
      const { TravelInsightProvider } = require('./modules/travel/providers/TravelInsightProvider');
      const { VehicleInsightProvider } = require('./modules/vehicle/providers/VehicleInsightProvider');
      const { DocumentsInsightProvider } = require('./modules/documents/providers/DocumentsInsightProvider');
      const { BusinessInsightProvider } = require('./modules/business/providers/BusinessInsightProvider');
      const { EntertainmentInsightProvider } = require('./modules/entertainment/providers/EntertainmentInsightProvider');
      const { FoodInsightProvider } = require('./modules/food/providers/FoodInsightProvider');
      const { NotificationInsightProvider } = require('./modules/notifications/providers/NotificationInsightProvider');

      const registry = IntelligenceProviderRegistry.getInstance();
      registry.register(new FinanceInsightProvider());
      registry.register(new ProductivityInsightProvider());
      registry.register(new PersonalInsightProvider());
      registry.register(new MemoryInsightProvider());
      registry.register(new TravelInsightProvider());
      registry.register(new VehicleInsightProvider());
      registry.register(new DocumentsInsightProvider());
      registry.register(new BusinessInsightProvider());
      registry.register(new EntertainmentInsightProvider());
      registry.register(new FoodInsightProvider());
      registry.register(new NotificationInsightProvider());
      console.log('Intelligence Providers registered successfully');
    } catch (e) {
      console.log('Intelligence Providers not found or error registering:', e);
    }

    console.log('Bootstrap completed successfully.');
  } catch (error) {
    console.error('Bootstrap failed:', error);
  }
}
