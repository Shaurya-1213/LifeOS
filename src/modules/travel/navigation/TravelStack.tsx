import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TravelDashboardScreen } from '../screens/TravelDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { TravelStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<TravelStackParamList>();

export function TravelStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TravelDashboard" component={TravelDashboardScreen} />
      <Stack.Screen name="TripList" component={PlaceholderScreen} />
      <Stack.Screen name="TripDetails" component={PlaceholderScreen} />
      <Stack.Screen name="AddEditTrip" component={PlaceholderScreen} />
      <Stack.Screen name="BucketList" component={PlaceholderScreen} />
      <Stack.Screen name="VisitedPlaces" component={PlaceholderScreen} />
      <Stack.Screen name="PlaceDetails" component={PlaceholderScreen} />
      <Stack.Screen name="PlaceSearch" component={PlaceholderScreen} />
      <Stack.Screen name="ItineraryPlanner" component={PlaceholderScreen} />
      <Stack.Screen name="TravelStatistics" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
