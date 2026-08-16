import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MemoryDashboardScreen } from '../screens/MemoryDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { MemoryListScreen } from '../screens/MemoryListScreen';
import { MemoryDetailsScreen } from '../screens/MemoryDetailsScreen';
import { MemoryFormScreen } from '../screens/MemoryFormScreen';
import { MemoriesStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<MemoriesStackParamList>();

export function MemoriesStack() {
  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MemoryDashboard" component={MemoryDashboardScreen} />
        <Stack.Screen name="MemoryList" component={MemoryListScreen} />
        <Stack.Screen name="AlbumList" component={PlaceholderScreen} />
        <Stack.Screen name="AchievementList" component={PlaceholderScreen} />
        <Stack.Screen name="QuotesLibrary" component={PlaceholderScreen} />
        <Stack.Screen name="PhotoVault" component={PlaceholderScreen} />
        <Stack.Screen name="MemoryDetails" component={MemoryDetailsScreen} />
        <Stack.Screen name="AlbumDetails" component={PlaceholderScreen} />
        <Stack.Screen name="AchievementDetails" component={PlaceholderScreen} />
        <Stack.Screen name="AddEditMemory" component={MemoryFormScreen} />
        <Stack.Screen name="JournalEditor" component={PlaceholderScreen} />
        <Stack.Screen name="ReflectionDashboard" component={PlaceholderScreen} />
        <Stack.Screen name="JournalDashboard" component={PlaceholderScreen} />
      </Stack.Navigator>
    </View>
  );
}
