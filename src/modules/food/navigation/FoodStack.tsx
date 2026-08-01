import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FoodDashboardScreen } from '../screens/FoodDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { FoodStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<FoodStackParamList>();

export function FoodStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FoodDashboard" component={FoodDashboardScreen} />
      <Stack.Screen name="FoodLibrary" component={PlaceholderScreen} />
      <Stack.Screen name="FoodDetails" component={PlaceholderScreen} />
      <Stack.Screen name="ExperienceDetails" component={PlaceholderScreen} />
      <Stack.Screen name="Wishlist" component={PlaceholderScreen} />
      <Stack.Screen name="Favorites" component={PlaceholderScreen} />
      <Stack.Screen name="FoodMap" component={PlaceholderScreen} />
      <Stack.Screen name="Statistics" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
