import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TravelDashboardScreen } from '../screens/TravelDashboardScreen';
import { TripListScreen } from '../screens/TripListScreen';
import { TripDetailsScreen } from '../screens/TripDetailsScreen';
import { TripFormScreen } from '../screens/TripFormScreen';
import { TravelBucketListScreen } from '../screens/TravelBucketListScreen';
import { VisitedPlacesScreen } from '../screens/VisitedPlacesScreen';
import { PlacesScreen } from '../screens/PlacesScreen';
import { PlaceDetailsScreen } from '../screens/PlaceDetailsScreen';
import { PlaceSearchScreen } from '../screens/PlaceSearchScreen';
import { ItineraryPlannerScreen } from '../screens/ItineraryPlannerScreen';
import { TripItineraryScreen } from '../screens/TripItineraryScreen';
import { TravelStatisticsScreen } from '../screens/TravelStatisticsScreen';
import { TravelStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<TravelStackParamList>();

export function TravelStack() {
  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="TravelDashboard" component={TravelDashboardScreen} />
        <Stack.Screen name="TripList" component={TripListScreen} />
        <Stack.Screen name="TripDetails" component={TripDetailsScreen} />
        <Stack.Screen name="TripItinerary" component={TripItineraryScreen} />
        <Stack.Screen name="AddEditTrip" component={TripFormScreen} />
        <Stack.Screen name="BucketList" component={TravelBucketListScreen} />
        <Stack.Screen name="Places" component={PlacesScreen} />
        <Stack.Screen name="VisitedPlaces" component={PlacesScreen} />
        <Stack.Screen name="PlaceDetails" component={PlaceDetailsScreen} />
        <Stack.Screen name="PlaceSearch" component={PlaceSearchScreen} />
        <Stack.Screen name="ItineraryPlanner" component={TripItineraryScreen} />
        <Stack.Screen name="TravelStatistics" component={TravelStatisticsScreen} />
      </Stack.Navigator>
    </View>
  );
}
