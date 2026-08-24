import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from '@/shared/types/navigation';
import { LifeOSCommandCenterScreen } from '@/modules/dashboard/screens/LifeOSCommandCenterScreen';
import { FinanceDashboardScreen } from '@/modules/finance/screens/FinanceDashboardScreen';
import { PaymentListScreen } from '@/modules/finance/screens/PaymentListScreen';
import { MoneyLentListScreen } from '@/modules/finance/screens/MoneyLentListScreen';
import { MoneyBorrowedListScreen } from '@/modules/finance/screens/MoneyBorrowedListScreen';
import { AddEditPaymentScreen } from '@/modules/finance/screens/AddEditPaymentScreen';
import { FinanceAnalyticsScreen } from '@/modules/finance/screens/FinanceAnalyticsScreen';
import { ConversationScreen } from '@/modules/assistant/screens/ConversationScreen';
import { NotificationCenterScreen } from '@/modules/notifications/screens/NotificationCenterScreen';
import { WorkspaceCreateScreen } from '@/modules/workspaces/screens/WorkspaceCreateScreen';
import { WorkspaceMembersScreen } from '@/modules/workspaces/screens/WorkspaceMembersScreen';
import { WorkspaceSettingsScreen } from '@/modules/workspaces/screens/WorkspaceSettingsScreen';
import { SecurityDashboardScreen } from '@/modules/security/screens/SecurityDashboardScreen';
import { ActivityFeedScreen } from '@/modules/activity/screens/ActivityFeedScreen';
import { RecentlyViewedScreen } from '@/modules/activity/screens/RecentlyViewedScreen';
import { FavoritesScreen } from '@/modules/favorites/screens/FavoritesScreen';
import { IntelligenceScreen } from '@/modules/intelligence/screens/IntelligenceScreen';
import { TimelineHomeScreen } from '@/modules/timeline/screens/TimelineScreens';
import { SyncDashboardScreen } from '@/modules/sync/screens/SyncScreens';
import { WorkflowExecutionDetailsScreen } from '@/modules/workflows/screens/WorkflowExecutionDetailsScreen';
import { ExploreScreen } from '@/navigation/screens/ExploreScreen';
import { AccountScreen } from '@/modules/settings/screens/AccountScreen';

// Secondary Domain Stacks embedded to retain bottom navigation bar across all screens
import { TravelStack } from '@/modules/travel/navigation/TravelStack';
import { VehicleStack } from '@/modules/vehicle/navigation/VehicleStack';
import { DocumentStack } from '@/modules/documents/navigation/DocumentStack';
import { BusinessStack } from '@/modules/business/navigation/BusinessStack';
import { EntertainmentStack } from '@/modules/entertainment/navigation/EntertainmentStack';
import { FoodStack } from '@/modules/food/navigation/FoodStack';
import { ProductivityStack } from '@/modules/productivity/navigation/ProductivityStack';
import { MemoriesStack } from '@/modules/memories/navigation/MemoriesStack';
import { PersonalStack } from '@/modules/personal/navigation/PersonalStack';
import { ExploreStack } from '@/navigation/stacks/ExploreStack';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={LifeOSCommandCenterScreen} />
      <Stack.Screen name="FinanceDashboard" component={FinanceDashboardScreen} />
      <Stack.Screen name="PaymentList" component={PaymentListScreen} />
      <Stack.Screen name="MoneyLentList" component={MoneyLentListScreen} />
      <Stack.Screen name="MoneyBorrowedList" component={MoneyBorrowedListScreen} />
      <Stack.Screen name="AddEditPayment" component={AddEditPaymentScreen} />
      <Stack.Screen name="FinanceAnalytics" component={FinanceAnalyticsScreen} />
      <Stack.Screen name="AssistantScreen" component={ConversationScreen} />
      <Stack.Screen name="NotificationCenter" component={NotificationCenterScreen} />
      <Stack.Screen name="WorkspaceCreateScreen" component={WorkspaceCreateScreen} />
      <Stack.Screen name="WorkspaceMembersScreen" component={WorkspaceMembersScreen} />
      <Stack.Screen name="WorkspaceSettingsScreen" component={WorkspaceSettingsScreen} />
      <Stack.Screen name="SecurityDashboardScreen" component={SecurityDashboardScreen} />
      <Stack.Screen name="ActivityFeedScreen" component={ActivityFeedScreen} />
      <Stack.Screen name="RecentlyViewedScreen" component={RecentlyViewedScreen} />
      <Stack.Screen name="FavoritesScreen" component={FavoritesScreen} />
      <Stack.Screen name="IntelligenceScreen" component={IntelligenceScreen} />
      <Stack.Screen name="TimelineHomeScreen" component={TimelineHomeScreen} />
      <Stack.Screen name="SyncDashboardScreen" component={SyncDashboardScreen} />
      <Stack.Screen name="WorkflowExecutionDetailsScreen" component={WorkflowExecutionDetailsScreen} />
      <Stack.Screen name="ExploreScreen" component={ExploreScreen} />
      <Stack.Screen name="AccountScreen" component={AccountScreen} />

      {/* Domain Stacks inside Home Tab */}
      <Stack.Screen name="TravelStack" component={TravelStack as any} />
      <Stack.Screen name="VehicleStack" component={VehicleStack as any} />
      <Stack.Screen name="DocumentStack" component={DocumentStack as any} />
      <Stack.Screen name="BusinessStack" component={BusinessStack as any} />
      <Stack.Screen name="EntertainmentStack" component={EntertainmentStack as any} />
      <Stack.Screen name="FoodStack" component={FoodStack as any} />
      <Stack.Screen name="ProductivityStack" component={ProductivityStack as any} />
      <Stack.Screen name="MemoriesStack" component={MemoriesStack as any} />
      <Stack.Screen name="PersonalStack" component={PersonalStack as any} />
      <Stack.Screen name="ExploreStack" component={ExploreStack as any} />
    </Stack.Navigator>
  );
}
