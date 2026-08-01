import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MemoryDashboardScreen } from '../screens/MemoryDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { MemoriesStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<MemoriesStackParamList>();

export function MemoriesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MemoryDashboard" component={MemoryDashboardScreen} />
      <Stack.Screen name="MemoryList" component={PlaceholderScreen} />
      <Stack.Screen name="AlbumList" component={PlaceholderScreen} />
      <Stack.Screen name="AchievementList" component={PlaceholderScreen} />
      <Stack.Screen name="QuotesLibrary" component={PlaceholderScreen} />
      <Stack.Screen name="PhotoVault" component={PlaceholderScreen} />
      <Stack.Screen name="MemoryDetails" component={PlaceholderScreen} />
      <Stack.Screen name="AlbumDetails" component={PlaceholderScreen} />
      <Stack.Screen name="AchievementDetails" component={PlaceholderScreen} />
      <Stack.Screen name="AddEditMemory" component={PlaceholderScreen} />
      <Stack.Screen name="JournalEditor" component={PlaceholderScreen} />
      <Stack.Screen name="ReflectionDashboard" component={PlaceholderScreen} />
      <Stack.Screen name="JournalDashboard" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
