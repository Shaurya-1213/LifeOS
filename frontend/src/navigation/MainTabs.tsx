import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import { MainTabParamList } from '@/shared/types/navigation';
import { useAppTheme } from '@/theme/ThemeProvider';

import { HomeStack } from '@/modules/dashboard/navigation/HomeStack';
import { ProductivityStack } from '@/modules/productivity/navigation/ProductivityStack';
import { PersonalStack } from '@/modules/personal/navigation/PersonalStack';
import { SettingsStack } from '@/modules/settings/navigation/SettingsStack';
import { MemoriesStack } from '@/modules/memories/navigation/MemoriesStack';
import { TravelStack } from '@/modules/travel/navigation/TravelStack';
import { VehicleStack } from '@/modules/vehicle/navigation/VehicleStack';
import { DocumentStack } from '@/modules/documents/navigation/DocumentStack';
import { BusinessStack } from '@/modules/business/navigation/BusinessStack';
import { EntertainmentStack } from '@/modules/entertainment/navigation/EntertainmentStack';
import { FoodStack } from '@/modules/food/navigation/FoodStack';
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
          name="PersonalTab"
          component={PersonalStack}
          options={{
            tabBarLabel: 'Personal',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="person" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="MemoriesTab"
          component={MemoriesStack}
          options={{
            tabBarLabel: 'Memories',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="photo-album" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="TravelTab"
          component={TravelStack}
          options={{
            tabBarLabel: 'Travel',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="flight" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="VehicleTab"
          component={VehicleStack}
          options={{
            tabBarLabel: 'Vehicle',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="directions-car" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="DocumentTab"
          component={DocumentStack}
          options={{
            tabBarLabel: 'Docs',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="folder" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="BusinessTab"
          component={BusinessStack}
          options={{
            tabBarLabel: 'Business',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="business-center" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="EntertainmentTab"
          component={EntertainmentStack}
          options={{
            tabBarLabel: 'Media',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="local-movies" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="FoodTab"
          component={FoodStack}
          options={{
            tabBarLabel: 'Food',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="restaurant" size={size} color={color} />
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
