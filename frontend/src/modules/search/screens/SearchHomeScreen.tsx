import React from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity, Keyboard } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { SearchBar } from '../../../shared/components/search/SearchBar';
import { useSearchStore } from '../state/SearchStore';
import { useSearchHistoryStore } from '../state/SearchHistoryStore';
import { SearchResultsScreen } from './SearchResultsScreen';
import { Ionicons } from '@expo/vector-icons';

const DOMAIN_SHORTCUTS = [
  { name: 'Travel & Trips', icon: 'airplane-outline', route: 'Travel' },
  { name: 'People & Contacts', icon: 'people-outline', route: 'Personal' },
  { name: 'Vehicles & Garage', icon: 'car-outline', route: 'Vehicle' },
  { name: 'Finance & Payments', icon: 'wallet-outline', route: 'Finance' },
  { name: 'Memories & Photos', icon: 'images-outline', route: 'Memories' },
  { name: 'Food & Dining', icon: 'restaurant-outline', route: 'Food' },
];

export function SearchHomeScreen({ navigation }: any) {
  const { theme } = useAppTheme();
  const { query, setQuery, isSearchActive, setSearchActive } = useSearchStore();
  const { recentSearches, removeSearch, clearHistory } = useSearchHistoryStore();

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
        {recentSearches.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Recent Searches</Text>
              <TouchableOpacity onPress={clearHistory}>
                <Text style={{ color: theme.colors.primary, fontSize: 13, fontWeight: '600' }}>Clear</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.chipContainer}>
              {recentSearches.map((item, index) => (
                <View key={index} style={[styles.recentChip, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                  <TouchableOpacity
                    style={styles.recentTextBtn}
                    onPress={() => {
                      setQuery(item);
                      setSearchActive(true);
                    }}
                  >
                    <Ionicons name="time-outline" size={14} color={theme.colors.text + '80'} />
                    <Text style={[styles.recentText, { color: theme.colors.text }]}>{item}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => removeSearch(item)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                    <Ionicons name="close-circle" size={16} color={theme.colors.text + '60'} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Explore Domains</Text>
          <View style={styles.domainGrid}>
            {DOMAIN_SHORTCUTS.map((item, idx) => (
              <TouchableOpacity
                key={idx}
                style={[styles.domainCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                onPress={() => navigation.navigate(item.route)}
              >
                <View style={[styles.iconCircle, { backgroundColor: theme.colors.primary + '15' }]}>
                  <Ionicons name={item.icon as any} size={22} color={theme.colors.primary} />
                </View>
                <Text style={[styles.domainName, { color: theme.colors.text }]}>{item.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16, paddingTop: 56, paddingBottom: 8 },
  scroll: { padding: 16 },
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700' },
  chipContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  recentChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1, gap: 6 },
  recentTextBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  recentText: { fontSize: 13, fontWeight: '500' },
  domainGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  domainCard: { width: '48%', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12, flexDirection: 'row', alignItems: 'center' },
  iconCircle: { width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  domainName: { fontSize: 13, fontWeight: '600', flex: 1 }
});
