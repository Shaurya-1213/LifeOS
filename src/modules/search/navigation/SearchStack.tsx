import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SearchProvider } from '../state/SearchContext';
import { SearchHomeScreen } from '../screens/SearchHomeScreen';

export type SearchStackParamList = {
  GlobalSearchHome: undefined;
  SearchResults: { query: string };
  SearchFilters: undefined;
};

const Stack = createNativeStackNavigator<SearchStackParamList>();

function PlaceholderScreen({ route }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{route.name} — Coming soon.</Text>
    </View>
  );
}

export function SearchStack() {
  return (
    <SearchProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="GlobalSearchHome" component={SearchHomeScreen} />
        <Stack.Screen name="SearchResults" component={PlaceholderScreen} />
        <Stack.Screen name="SearchFilters" component={PlaceholderScreen} />
      </Stack.Navigator>
    </SearchProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, fontWeight: 'bold' }
});
