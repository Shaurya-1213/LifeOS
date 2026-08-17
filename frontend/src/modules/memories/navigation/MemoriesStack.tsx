import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MemoryDashboardScreen } from '../screens/MemoryDashboardScreen';
import { MemoryListScreen } from '../screens/MemoryListScreen';
import { AlbumListScreen } from '../screens/AlbumListScreen';
import { AlbumDetailsScreen } from '../screens/AlbumDetailsScreen';
import { AchievementListScreen } from '../screens/AchievementListScreen';
import { AchievementDetailsScreen } from '../screens/AchievementDetailsScreen';
import { QuotesLibraryScreen } from '../screens/QuotesLibraryScreen';
import { PhotoVaultScreen } from '../screens/PhotoVaultScreen';
import { MemoryDetailsScreen } from '../screens/MemoryDetailsScreen';
import { MemoryFormScreen } from '../screens/MemoryFormScreen';
import { JournalEditorScreen } from '../screens/JournalEditorScreen';
import { ReflectionDashboardScreen } from '../screens/ReflectionDashboardScreen';
import { JournalDashboardScreen } from '../screens/JournalDashboardScreen';
import { MemoriesStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<MemoriesStackParamList>();

export function MemoriesStack() {
  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MemoryDashboard" component={MemoryDashboardScreen} />
        <Stack.Screen name="MemoryList" component={MemoryListScreen} />
        <Stack.Screen name="AlbumList" component={AlbumListScreen} />
        <Stack.Screen name="AchievementList" component={AchievementListScreen} />
        <Stack.Screen name="QuotesLibrary" component={QuotesLibraryScreen} />
        <Stack.Screen name="PhotoVault" component={PhotoVaultScreen} />
        <Stack.Screen name="MemoryDetails" component={MemoryDetailsScreen} />
        <Stack.Screen name="AlbumDetails" component={AlbumDetailsScreen} />
        <Stack.Screen name="AchievementDetails" component={AchievementDetailsScreen} />
        <Stack.Screen name="AddEditMemory" component={MemoryFormScreen} />
        <Stack.Screen name="JournalEditor" component={JournalEditorScreen} />
        <Stack.Screen name="ReflectionDashboard" component={ReflectionDashboardScreen} />
        <Stack.Screen name="JournalDashboard" component={JournalDashboardScreen} />
      </Stack.Navigator>
    </View>
  );
}
