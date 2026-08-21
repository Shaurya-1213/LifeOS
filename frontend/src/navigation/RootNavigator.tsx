import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootNavigationParamList } from '@/shared/types/navigation';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { useAuth } from '@/core/auth/AuthProvider';
import { OnboardingScreen } from '@/modules/onboarding/screens/OnboardingScreen';
import { storageAdapter } from '@/core/storage/StorageAdapter';

// Secondary Domain Stacks
import { TravelStack } from '@/modules/travel/navigation/TravelStack';
import { VehicleStack } from '@/modules/vehicle/navigation/VehicleStack';
import { DocumentStack } from '@/modules/documents/navigation/DocumentStack';
import { BusinessStack } from '@/modules/business/navigation/BusinessStack';
import { EntertainmentStack } from '@/modules/entertainment/navigation/EntertainmentStack';
import { FoodStack } from '@/modules/food/navigation/FoodStack';
import { ProductivityStack } from '@/modules/productivity/navigation/ProductivityStack';
import { MemoriesStack } from '@/modules/memories/navigation/MemoriesStack';
import { PersonalStack } from '@/modules/personal/navigation/PersonalStack';
import { SearchStack } from '@/modules/search/navigation/SearchStack';
import { SettingsStack } from '@/modules/settings/navigation/SettingsStack';
import { ExploreStack } from './stacks/ExploreStack';

// Standalone Screens
import { ActivityFeedScreen } from '@/modules/activity/screens/ActivityFeedScreen';
import { RecentlyViewedScreen } from '@/modules/activity/screens/RecentlyViewedScreen';
import { FavoritesScreen } from '@/modules/favorites/screens/FavoritesScreen';
import { SecurityDashboardScreen } from '@/modules/security/screens/SecurityDashboardScreen';
import { WorkflowExecutionDetailsScreen } from '@/modules/workflows/screens/WorkflowExecutionDetailsScreen';
import { TimelineHomeScreen } from '@/modules/timeline/screens/TimelineScreens';
import { SyncDashboardScreen } from '@/modules/sync/screens/SyncScreens';
import { IntelligenceScreen } from '@/modules/intelligence/screens/IntelligenceScreen';

const Stack = createNativeStackNavigator<RootNavigationParamList>();
const ONBOARDING_STORAGE_KEY = 'lifeos_onboarding_completed';

export function RootNavigator() {
  const { status } = useAuth();
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean | null>(null);

  useEffect(() => {
    if (status === 'authenticated') {
      storageAdapter.get<boolean>(ONBOARDING_STORAGE_KEY).then((completed) => {
        setHasCompletedOnboarding(!!completed);
      });
    }
  }, [status]);

  if (status === 'authenticated' && hasCompletedOnboarding === false) {
    return <OnboardingScreen onComplete={() => setHasCompletedOnboarding(true)} />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {status === 'authenticated' ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} />

          {/* Secondary Domain Stacks */}
          <Stack.Screen name="TravelStack" component={TravelStack} />
          <Stack.Screen name="VehicleStack" component={VehicleStack} />
          <Stack.Screen name="DocumentStack" component={DocumentStack} />
          <Stack.Screen name="BusinessStack" component={BusinessStack} />
          <Stack.Screen name="EntertainmentStack" component={EntertainmentStack} />
          <Stack.Screen name="FoodStack" component={FoodStack} />
          <Stack.Screen name="ProductivityStack" component={ProductivityStack} />
          <Stack.Screen name="MemoriesStack" component={MemoriesStack} />
          <Stack.Screen name="PersonalStack" component={PersonalStack} />
          <Stack.Screen name="SearchStack" component={SearchStack} />
          <Stack.Screen name="SettingsStack" component={SettingsStack} />
          <Stack.Screen name="ExploreStack" component={ExploreStack} />

          {/* Standalone Screens */}
          <Stack.Screen name="ActivityFeedScreen" component={ActivityFeedScreen} />
          <Stack.Screen name="RecentlyViewedScreen" component={RecentlyViewedScreen} />
          <Stack.Screen name="FavoritesScreen" component={FavoritesScreen} />
          <Stack.Screen name="SecurityDashboardScreen" component={SecurityDashboardScreen} />
          <Stack.Screen name="WorkflowExecutionDetailsScreen" component={WorkflowExecutionDetailsScreen} />
          <Stack.Screen name="TimelineHomeScreen" component={TimelineHomeScreen} />
          <Stack.Screen name="SyncDashboardScreen" component={SyncDashboardScreen} />
          <Stack.Screen name="IntelligenceScreen" component={IntelligenceScreen} />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
