import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Keyboard } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { SearchBar } from '../../../shared/components/search/SearchBar';
import { useSearchStore } from '../state/SearchStore';
import { SearchResultsScreen } from './SearchResultsScreen';
import { Text } from 'react-native';

export function SearchHomeScreen({ navigation }: any) {
  const { theme } = useAppTheme();
  const { query, setQuery, isSearchActive, setSearchActive } = useSearchStore();

  const handleClear = () => {
    setQuery('');
    setSearchActive(false);
    Keyboard.dismiss();
  };

  if (isSearchActive || query.length > 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.header}>
          <SearchBar 
            value={query} 
            onChangeText={setQuery} 
            onClear={handleClear} 
            onFocus={() => setSearchActive(true)}
          />
        </View>
        <SearchResultsScreen />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <SearchBar 
          value={query} 
          onChangeText={setQuery} 
          onFocus={() => setSearchActive(true)} 
        />
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Quick Actions</Text>
        <View style={styles.placeholder}><Text style={{color: theme.colors.text}}>Create Task, Add Expense, Log Memory...</Text></View>
        
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Continue Working</Text>
        <View style={styles.placeholder}><Text style={{color: theme.colors.text}}>Recent Documents, Drafts...</Text></View>
        
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Trending / Favorites</Text>
        <View style={styles.placeholder}><Text style={{color: theme.colors.text}}>Pinned trips, favorite recipes...</Text></View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16, paddingTop: 60 },
  scroll: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, marginTop: 24 },
  placeholder: { height: 100, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: 'gray', alignItems: 'center', justifyContent: 'center' }
});
