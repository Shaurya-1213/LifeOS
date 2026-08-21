import React, { useState } from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '@/shared/types/navigation';
import { GlassmorphicTabBar } from './components/GlassmorphicTabBar';
import { QuickAddBottomSheet } from '@/shared/components/QuickAddBottomSheet';
import { QuickCaptureModal } from '@/core/capture/QuickCaptureModal';

import { HomeStack } from '@/modules/dashboard/navigation/HomeStack';
import { AssistantStack } from './stacks/AssistantStack';
import { SearchStack } from '@/modules/search/navigation/SearchStack';
import { SettingsStack } from '@/modules/settings/navigation/SettingsStack';

const Tab = createBottomTabNavigator<MainTabParamList>();

const DummyAddScreen = () => <View style={{ flex: 1, backgroundColor: '#0B0F19' }} />;

export function MainTabs() {
  const [isQuickAddVisible, setQuickAddVisible] = useState(false);

  return (
    <>
      <Tab.Navigator
        tabBar={(props) => (
          <GlassmorphicTabBar
            {...props}
            onOpenQuickAdd={() => setQuickAddVisible(true)}
          />
        )}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStack}
          options={{
            tabBarLabel: 'Home',
          }}
        />
        <Tab.Screen
          name="AITab"
          component={AssistantStack}
          options={{
            tabBarLabel: 'LifeOS AI',
          }}
        />
        <Tab.Screen
          name="AddTab"
          component={DummyAddScreen}
          options={{
            tabBarLabel: '',
          }}
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
              setQuickAddVisible(true);
            },
          }}
        />
        <Tab.Screen
          name="SearchTab"
          component={SearchStack}
          options={{
            tabBarLabel: 'Search',
          }}
        />
        <Tab.Screen
          name="ProfileTab"
          component={SettingsStack}
          options={{
            tabBarLabel: 'Profile',
          }}
        />
      </Tab.Navigator>

      <QuickAddBottomSheet
        visible={isQuickAddVisible}
        onClose={() => setQuickAddVisible(false)}
      />

      <QuickCaptureModal />
    </>
  );
}
