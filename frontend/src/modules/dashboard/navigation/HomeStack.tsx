import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from '@/shared/types/navigation';

// Core Command Center & Dashboard
import { LifeOSCommandCenterScreen } from '@/modules/dashboard/screens/LifeOSCommandCenterScreen';
import { ExploreScreen } from '@/navigation/screens/ExploreScreen';
import { AccountScreen } from '@/modules/settings/screens/AccountScreen';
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

// Finance Module Screens (UI-13 through UI-18)
import { FinanceDashboardScreen } from '@/modules/finance/screens/FinanceDashboardScreen';
import { PaymentListScreen } from '@/modules/finance/screens/PaymentListScreen';
import { MoneyLentListScreen } from '@/modules/finance/screens/MoneyLentListScreen';
import { MoneyBorrowedListScreen } from '@/modules/finance/screens/MoneyBorrowedListScreen';
import { AddEditPaymentScreen } from '@/modules/finance/screens/AddEditPaymentScreen';
import { FinanceAnalyticsScreen } from '@/modules/finance/screens/FinanceAnalyticsScreen';

// Travel Module Screens (UI-19, UI-20, & Full Sub-screens)
import { TravelDashboardScreen } from '@/modules/travel/screens/TravelDashboardScreen';
import { TripListScreen } from '@/modules/travel/screens/TripListScreen';
import { TripDetailsScreen } from '@/modules/travel/screens/TripDetailsScreen';
import { TripFormScreen } from '@/modules/travel/screens/TripFormScreen';
import { TravelBucketListScreen } from '@/modules/travel/screens/TravelBucketListScreen';
import { PlacesScreen } from '@/modules/travel/screens/PlacesScreen';
import { VisitedPlacesScreen } from '@/modules/travel/screens/VisitedPlacesScreen';
import { PlaceDetailsScreen } from '@/modules/travel/screens/PlaceDetailsScreen';
import { PlaceSearchScreen } from '@/modules/travel/screens/PlaceSearchScreen';
import { ItineraryPlannerScreen } from '@/modules/travel/screens/ItineraryPlannerScreen';
import { TripItineraryScreen } from '@/modules/travel/screens/TripItineraryScreen';
import { TravelStatisticsScreen } from '@/modules/travel/screens/TravelStatisticsScreen';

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
      {/* Home Command Center & Hub */}
      <Stack.Screen name="HomeScreen" component={LifeOSCommandCenterScreen} />
      <Stack.Screen name="ExploreScreen" component={ExploreScreen} />
      <Stack.Screen name="AccountScreen" component={AccountScreen} />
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

      {/* Finance Screens */}
      <Stack.Screen name="FinanceDashboard" component={FinanceDashboardScreen} />
      <Stack.Screen name="PaymentList" component={PaymentListScreen} />
      <Stack.Screen name="MoneyLentList" component={MoneyLentListScreen} />
      <Stack.Screen name="MoneyBorrowedList" component={MoneyBorrowedListScreen} />
      <Stack.Screen name="AddEditPayment" component={AddEditPaymentScreen} />
      <Stack.Screen name="FinanceAnalytics" component={FinanceAnalyticsScreen} />

      {/* Travel Screens */}
      <Stack.Screen name="TravelDashboard" component={TravelDashboardScreen} />
      <Stack.Screen name="TripList" component={TripListScreen} />
      <Stack.Screen name="TripDetails" component={TripDetailsScreen} />
      <Stack.Screen name="AddEditTrip" component={TripFormScreen} />
      <Stack.Screen name="BucketList" component={TravelBucketListScreen} />
      <Stack.Screen name="Places" component={PlacesScreen} />
      <Stack.Screen name="VisitedPlaces" component={PlacesScreen} />
      <Stack.Screen name="PlaceDetails" component={PlaceDetailsScreen} />
      <Stack.Screen name="PlaceSearch" component={PlaceSearchScreen} />
      <Stack.Screen name="ItineraryPlanner" component={TripItineraryScreen} />
      <Stack.Screen name="TripItinerary" component={TripItineraryScreen} />
      <Stack.Screen name="TravelStatistics" component={TravelStatisticsScreen} />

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
