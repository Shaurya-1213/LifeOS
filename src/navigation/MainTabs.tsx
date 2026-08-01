import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import { MainTabParamList } from '@/shared/types/navigation';
import { useAppTheme } from '@/theme/ThemeProvider';

import { HomeStack } from '@/modules/dashboard/navigation/HomeStack';
import { ProductivityStack } from '@/modules/productivity/navigation/ProductivityStack';
import { ExploreStack } from '@/navigation/stacks/ExploreStack';
import { SettingsStack } from '@/modules/settings/navigation/SettingsStack';
import { QuickAddBottomSheet } from '@/shared/components/QuickAddBottomSheet';

const Tab = createBottomTabNavigator<MainTabParamList>();

const DummyQuickAdd = () => <View />;

export function MainTabs() {
  const { theme } = useAppTheme();
  const [isQuickAddVisible, setQuickAddVisible] = useState(false);

  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.text + '80',
          tabBarStyle: {
            backgroundColor: theme.colors.card,
            borderTopColor: theme.colors.border,
            elevation: 0,
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStack}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="home" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="PlannerTab"
          component={ProductivityStack}
          options={{
            tabBarLabel: 'Planner',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="calendar-today" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="QuickAdd"
          component={DummyQuickAdd}
          options={{
            tabBarLabel: '',
            tabBarIcon: () => (
              <View style={[styles.fab, { backgroundColor: theme.colors.primary }]}>
                <MaterialIcons name="add" size={32} color="#FFFFFF" />
              </View>
            ),
          }}
          listeners={{
            tabPress: e => {
              e.preventDefault();
              setQuickAddVisible(true);
            },
          }}
        />
        <Tab.Screen
          name="ExploreTab"
          component={ExploreStack}
          options={{
            tabBarLabel: 'Explore',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="explore" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="SettingsTab"
          component={SettingsStack}
          options={{
            tabBarLabel: 'Settings',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="settings" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>

      <QuickAddBottomSheet
        visible={isQuickAddVisible}
        onClose={() => setQuickAddVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  }
});
