import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FoodDashboardScreen } from '../screens/FoodDashboardScreen';
import { FoodLibraryScreen } from '../screens/FoodLibraryScreen';
import { FoodDetailsScreen } from '../screens/FoodDetailsScreen';
import { FoodFormScreen } from '../screens/FoodFormScreen';
import { ExperienceDetailsScreen } from '../screens/ExperienceDetailsScreen';
import { ExperienceFormScreen } from '../screens/ExperienceFormScreen';
import { WishlistScreen } from '../screens/WishlistScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { FoodStatisticsScreen } from '../screens/FoodStatisticsScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { FoodStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<FoodStackParamList>();

export function FoodStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FoodDashboard" component={FoodDashboardScreen} />
      <Stack.Screen name="FoodLibrary" component={FoodLibraryScreen} />
      <Stack.Screen name="FoodDetails" component={FoodDetailsScreen} />
      <Stack.Screen name="AddEditFood" component={FoodFormScreen} />
      <Stack.Screen name="ExperienceDetails" component={ExperienceDetailsScreen} />
      <Stack.Screen name="AddEditExperience" component={ExperienceFormScreen} />
      <Stack.Screen name="Wishlist" component={WishlistScreen} />
      <Stack.Screen name="Favorites" component={FavoritesScreen} />
      <Stack.Screen name="FoodMap" component={PlaceholderScreen} />
      <Stack.Screen name="Statistics" component={FoodStatisticsScreen} />
    </Stack.Navigator>
  );
}
