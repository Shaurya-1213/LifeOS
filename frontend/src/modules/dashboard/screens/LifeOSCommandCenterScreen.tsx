import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  StyleSheet,
  RefreshControl,
  StatusBar,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useDashboard, useRefreshDashboard } from '../api/hooks';
import { useIntelligenceRefresh } from '../../intelligence/api/hooks';
import { useTimeline } from '../../timeline/api/hooks';
import { useWorkflowExecutions } from '../../workflows/api/hooks';
import { usePersonalIntelligenceStore } from '@/core/intelligence/PersonalIntelligenceStore';
import { OfflineBanner } from '@/shared/components/sync/OfflineBanner';
import { AttentionCenterWidget } from '../components/AttentionCenterWidget';

// UI-01 Production Components
import { HomeHeader } from '../components/HomeHeader';
import { GreetingSection } from '../components/GreetingSection';
import { PersonalSummaryCarousel } from '../components/PersonalSummaryCarousel';
import { TodayAgendaSection } from '../components/TodayAgendaSection';
import { QuickAccessSection } from '../components/QuickAccessSection';
import { RecentNotesSection } from '../components/RecentNotesSection';
import { FocusNowSection } from '../components/FocusNowSection';
import { ExploreEntryCard } from '../components/ExploreEntryCard';
import { HomeRecentSection } from '../components/HomeRecentSection';

export function LifeOSCommandCenterScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [showFocusMode, setShowFocusMode] = useState(false);

  const { refetch: refetchDashboard, isFetching: isFetchingDashboard } = useDashboard();
  const refreshMutation = useRefreshDashboard();
  const refreshIntelMutation = useIntelligenceRefresh();
  const { refetch: refetchTimeline } = useTimeline();
  const { refetch: refetchAutomations } = useWorkflowExecutions();

  const fetchDailyPlan = usePersonalIntelligenceStore((s) => s.fetchDailyPlan);
  const fetchFocusItems = usePersonalIntelligenceStore((s) => s.fetchFocusItems);

  useEffect(() => {
    fetchDailyPlan().catch(() => {});
    fetchFocusItems().catch(() => {});
  }, [fetchDailyPlan, fetchFocusItems]);

  const onRefresh = async () => {
    await Promise.all([
      refreshMutation.mutateAsync().catch(() => {}),
      refreshIntelMutation.mutateAsync().catch(() => {}),
      refetchDashboard().catch(() => {}),
      refetchTimeline().catch(() => {}),
      refetchAutomations().catch(() => {}),
      fetchDailyPlan().catch(() => {}),
      fetchFocusItems().catch(() => {}),
    ]);
  };

  const isRefreshing = refreshMutation.isPending || isFetchingDashboard;

  return (
    <View style={[styles.container, { backgroundColor: '#05070B' }]}>
      <StatusBar barStyle="light-content" backgroundColor="#05070B" translucent={false} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, Platform.OS === 'ios' ? 12 : 8),
            paddingBottom: Math.max(insets.bottom + 130, 160),
          },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#818CF8"
            colors={['#818CF8', '#3B82F6']}
          />
        }
      >
        {/* Offline Banner */}
        <OfflineBanner />

        {/* Top Glass Header */}
        <HomeHeader />

        {/* Dynamic Personal Greeting & Focus Pill */}
        <GreetingSection
          userName="Shaurya"
          onFocusPress={() => setShowFocusMode((prev) => !prev)}
        />

        {/* Focus Mode Items if triggered or active */}
        {showFocusMode && <FocusNowSection />}

        {/* Horizontally Scrollable Personal Summary Cards */}
        <PersonalSummaryCarousel />

        {/* Today's Agenda Card */}
        <TodayAgendaSection />

        {/* Quick Access Action Tiles */}
        <QuickAccessSection />

        {/* Recent Notes & Ideas */}
        <RecentNotesSection />

        {/* Needs Attention Widget (if critical items pending) */}
        <AttentionCenterWidget />

        {/* UI-06 Explore LifeOS Entry Card */}
        <ExploreEntryCard />

        {/* 5-Item Recent Section */}
        <HomeRecentSection />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#05070B',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
