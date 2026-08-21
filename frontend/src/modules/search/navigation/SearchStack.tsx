import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SearchProvider } from '../state/SearchContext';
import { SearchHomeScreen } from '../screens/SearchHomeScreen';
import { SearchResultsScreen } from '../screens/SearchResultsScreen';
import { SearchStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<SearchStackParamList>();

export function SearchStack() {
  return (
    <SearchProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="GlobalSearchHome" component={SearchHomeScreen} />
        <Stack.Screen name="SearchResults" component={SearchResultsScreen} />
        <Stack.Screen name="SearchFilters" component={SearchResultsScreen} />
      </Stack.Navigator>
    </SearchProvider>
  );
}
