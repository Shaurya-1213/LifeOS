import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { EntertainmentDashboardScreen } from '../screens/EntertainmentDashboardScreen';
import { MediaLibraryScreen } from '../screens/MediaLibraryScreen';
import { MediaDetailsScreen } from '../screens/MediaDetailsScreen';
import { MediaFormScreen } from '../screens/MediaFormScreen';
import { EntertainmentFavoritesScreen } from '../screens/EntertainmentFavoritesScreen';
import { ContinueWatchingScreen } from '../screens/ContinueWatchingScreen';
import { EntertainmentStatisticsScreen } from '../screens/EntertainmentStatisticsScreen';
import { EntertainmentStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<EntertainmentStackParamList>();

export function EntertainmentStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EntertainmentDashboard" component={EntertainmentDashboardScreen} />
      <Stack.Screen name="MediaLibrary" component={MediaLibraryScreen} />
      <Stack.Screen name="MediaDetails" component={MediaDetailsScreen} />
      <Stack.Screen name="AddEditMedia" component={MediaFormScreen} />
      <Stack.Screen name="Favorites" component={EntertainmentFavoritesScreen} />
      <Stack.Screen name="ContinueWatching" component={ContinueWatchingScreen} />
      <Stack.Screen name="ContinueReading" component={ContinueWatchingScreen} />
      <Stack.Screen name="ContinueListening" component={ContinueWatchingScreen} />
      <Stack.Screen name="Statistics" component={EntertainmentStatisticsScreen} />
    </Stack.Navigator>
  );
}
