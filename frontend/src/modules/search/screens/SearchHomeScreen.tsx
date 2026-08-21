import React from 'react';
import { View, ScrollView, StyleSheet, Keyboard, StatusBar, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useSearchStore } from '../state/SearchStore';
import { useSearchHistoryStore } from '../state/SearchHistoryStore';
import { SearchResultsScreen } from './SearchResultsScreen';

// Production UI-04 Components
import { SearchHeader } from '../components/SearchHeader';
import { RecentSearchesCard } from '../components/RecentSearchesCard';
import { BrowseCategoryGrid, CategoryItem } from '../components/BrowseCategoryGrid';
import { SuggestedQueriesSection } from '../components/SuggestedQueriesSection';

export function SearchHomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { query, setQuery, isSearchActive, setSearchActive } = useSearchStore();
  const { recentSearches, clearHistory, addSearch } = useSearchHistoryStore();

  const handleClear = () => {
    setQuery('');
    setSearchActive(false);
    Keyboard.dismiss();
  };

  const handleSelectQuery = (selectedQuery: string) => {
    setQuery(selectedQuery);
    setSearchActive(true);
    addSearch(selectedQuery);
  };

  const handleSelectCategory = (cat: CategoryItem) => {
    const rootNav = navigation.getParent() || navigation;
    if (cat.targetStack && cat.targetScreen) {
      try {
        rootNav.navigate(cat.targetStack, { screen: cat.targetScreen });
      } catch {
        navigation.navigate(cat.targetStack, { screen: cat.targetScreen });
      }
    } else if (cat.targetStack) {
      try {
        rootNav.navigate(cat.targetStack);
      } catch {
        navigation.navigate(cat.targetStack);
      }
    }
  };

  const handleSelectSuggestion = (prompt: string) => {
    // Navigate to LifeOS AI Assistant Tab
    const rootNav = navigation.getParent() || navigation;
    try {
      rootNav.navigate('AITab');
    } catch {
      navigation.navigate('AITab');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020508" translucent={false} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, Platform.OS === 'ios' ? 12 : 8),
            paddingBottom: Math.max(insets.bottom + 120, 150),
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Search Header with Illuminated Input Bar */}
        <SearchHeader
          query={query}
          onChangeQuery={(text) => {
            setQuery(text);
            if (text.trim().length > 0) {
              setSearchActive(true);
            }
          }}
          onClear={handleClear}
          onFocus={() => setSearchActive(true)}
          onSubmit={() => {
            if (query.trim().length > 0) {
              addSearch(query.trim());
              setSearchActive(true);
            }
          }}
        />

        {/* Dynamic Display: Results or Default Discovery Surface */}
        {isSearchActive && query.trim().length > 0 ? (
          <SearchResultsScreen />
        ) : (
          <>
            {/* Recent Searches Glass Card */}
            <RecentSearchesCard
              recentQueries={recentSearches}
              onSelectQuery={handleSelectQuery}
              onClearAll={clearHistory}
            />

            {/* 3-Column Browse By Category Grid */}
            <BrowseCategoryGrid
              onSelectCategory={handleSelectCategory}
              onViewAll={() => {
                const rootNav = navigation.getParent() || navigation;
                try {
                  rootNav.navigate('ExploreStack');
                } catch {
                  navigation.navigate('ExploreStack');
                }
              }}
            />

            {/* Suggested for you AI Cards */}
            <SuggestedQueriesSection onSelectSuggestion={handleSelectSuggestion} />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020508',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
