import React from 'react';
import { View, ScrollView, StyleSheet, StatusBar, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// UI-06 Production Components
import { ExploreHeader } from '../components/explore/ExploreHeader';
import { ExploreHeroCard } from '../components/explore/ExploreHeroCard';
import { ExploreCategoryGrid } from '../components/explore/ExploreCategoryGrid';
import { ExploreMoreGrid } from '../components/explore/ExploreMoreGrid';
import { ExploreRecentSection } from '../components/explore/ExploreRecentSection';

export function ExploreScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020407" translucent={false} />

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
        {/* Explore Header (Title, Subtitle & Search Bar) */}
        <ExploreHeader />

        {/* Explore Hero Card with Cosmic Glow */}
        <ExploreHeroCard />

        {/* 2-Column Categories Grid (10 Core Domains) */}
        <ExploreCategoryGrid />

        {/* 2-Column More LifeOS Grid (6 Capabilities) */}
        <ExploreMoreGrid />

        {/* Recent Section with Viewed/Edited Filter & View All */}
        <ExploreRecentSection />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020407',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
