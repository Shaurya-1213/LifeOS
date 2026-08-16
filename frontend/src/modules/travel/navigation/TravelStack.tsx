import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TravelDashboardScreen } from '../screens/TravelDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { TripListScreen } from '../screens/TripListScreen';
import { TripDetailsScreen } from '../screens/TripDetailsScreen';
import { TripFormScreen } from '../screens/TripFormScreen';
import { TravelStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<TravelStackParamList>();

export function TravelStack() {
  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="TravelDashboard" component={TravelDashboardScreen} />
        <Stack.Screen name="TripList" component={TripListScreen} />
        <Stack.Screen name="TripDetails" component={TripDetailsScreen} />
        <Stack.Screen name="AddEditTrip" component={TripFormScreen} />
        <Stack.Screen name="BucketList" component={PlaceholderScreen} />
        <Stack.Screen name="VisitedPlaces" component={PlaceholderScreen} />
        <Stack.Screen name="PlaceDetails" component={PlaceholderScreen} />
        <Stack.Screen name="PlaceSearch" component={PlaceholderScreen} />
        <Stack.Screen name="ItineraryPlanner" component={PlaceholderScreen} />
        <Stack.Screen name="TravelStatistics" component={PlaceholderScreen} />
      </Stack.Navigator>
    </View>
  );
}
