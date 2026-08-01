import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { EntertainmentDashboardScreen } from '../screens/EntertainmentDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { EntertainmentStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<EntertainmentStackParamList>();

export function EntertainmentStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EntertainmentDashboard" component={EntertainmentDashboardScreen} />
      <Stack.Screen name="MediaLibrary" component={PlaceholderScreen} />
      <Stack.Screen name="MediaDetails" component={PlaceholderScreen} />
      <Stack.Screen name="Favorites" component={PlaceholderScreen} />
      <Stack.Screen name="ContinueWatching" component={PlaceholderScreen} />
      <Stack.Screen name="Statistics" component={PlaceholderScreen} />
      <Stack.Screen name="Search" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
