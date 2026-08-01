import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function SearchFiltersScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Advanced Filters (Date, Location, Status)</Text>
    </View>
  );
}

export function SavedSearchesScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Saved & Pinned Searches</Text>
    </View>
  );
}

export function SearchHistoryScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Search History grouped by Today, Yesterday, Older</Text>
    </View>
  );
}
