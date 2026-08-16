import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '@/shared/types/navigation';
import { SettingsScreen } from '@/modules/settings/screens/SettingsScreen';

import { PersonalizationDashboardScreen } from '@/modules/personalization/screens/PersonalizationDashboardScreen';

const Stack = createNativeStackNavigator<any>();

export function SettingsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
      <Stack.Screen name="PersonalizationDashboard" component={PersonalizationDashboardScreen} />
    </Stack.Navigator>
  );
}
