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
    </Stack.Navigator>
  );
}
