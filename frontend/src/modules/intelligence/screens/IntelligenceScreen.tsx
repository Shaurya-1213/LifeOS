import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import {
  useInsights,
  useRecommendations,
  usePatterns,
  useIntelligenceRefresh,
  useDismissInsight,
  useSnoozeInsight,
} from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { NavigationResolver } from '../../search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';
import { DOMAIN_FILTERS } from '@/modules/activity/components/ActivityFilterBar';

type IntelligenceTab = 'FOR_YOU' | 'PATTERNS' | 'RECOMMENDATIONS' | 'DISMISSED';

export function IntelligenceScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<IntelligenceTab>('FOR_YOU');
  const [selectedDomain, setSelectedDomain] = useState('All');

  const domainParam = selectedDomain !== 'All' ? selectedDomain : undefined;

  const {
    data: insights = [],
    isLoading: isInsightsLoading,
    refetch: refetchInsights,
  } = useInsights({
    status: activeTab === 'DISMISSED' ? 'DISMISSED' : 'ACTIVE',
    domain: domainParam,
  });

  const {
    data: recommendations = [],
    isLoading: isRecsLoading,
    refetch: refetchRecs,
  } = useRecommendations({
    status: activeTab === 'DISMISSED' ? 'DISMISSED' : 'ACTIVE',
    domain: domainParam,
  });

  const {
    data: patterns = [],
    isLoading: isPatternsLoading,
    refetch: refetchPatterns,
  } = usePatterns({ domain: domainParam });

  const refreshMutation = useIntelligenceRefresh();
  const dismissMutation = useDismissInsight();
  const snoozeMutation = useSnoozeInsight();

  const onRefresh = async () => {
    await refreshMutation.mutateAsync();
    await Promise.all([refetchInsights(), refetchRecs(), refetchPatterns()]);
  };

  const handleDismiss = async (id: string) => {
    await dismissMutation.mutateAsync(id);
  };

  const handleSnooze = async (id: string) => {
    await snoozeMutation.mutateAsync({ id, days: 3 });
  };

  const handleEntityNav = (item: any) => {
    if (item.navigationMetadata) {
      NavigationResolver.navigate(navigation, item.navigationMetadata);
    } else if (item.entityId && item.entityType) {
      NavigationResolver.navigate(navigation, {
        entityType: item.entityType,
        entityId: item.entityId,
      });
    }
  };

  const isLoading = isInsightsLoading || isRecsLoading || isPatternsLoading;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Intelligence Hub</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          Explainable AI recommendations, life insights & pattern detection
        </Text>
      </View>

      {/* Tabs */}
      <View style={[styles.tabBar, { borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'FOR_YOU' && { borderBottomColor: theme.colors.primary, borderBottomWidth: 2 }]}
          onPress={() => setActiveTab('FOR_YOU')}
        >
          <Text style={[styles.tabText, { color: activeTab === 'FOR_YOU' ? theme.colors.primary : theme.colors.text + '70' }]}>
            For You
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'RECOMMENDATIONS' && { borderBottomColor: theme.colors.primary, borderBottomWidth: 2 }]}
          onPress={() => setActiveTab('RECOMMENDATIONS')}
        >
          <Text style={[styles.tabText, { color: activeTab === 'RECOMMENDATIONS' ? theme.colors.primary : theme.colors.text + '70' }]}>
            Recommendations
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'PATTERNS' && { borderBottomColor: theme.colors.primary, borderBottomWidth: 2 }]}
          onPress={() => setActiveTab('PATTERNS')}
        >
          <Text style={[styles.tabText, { color: activeTab === 'PATTERNS' ? theme.colors.primary : theme.colors.text + '70' }]}>
            Patterns
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'DISMISSED' && { borderBottomColor: theme.colors.primary, borderBottomWidth: 2 }]}
          onPress={() => setActiveTab('DISMISSED')}
        >
          <Text style={[styles.tabText, { color: activeTab === 'DISMISSED' ? theme.colors.primary : theme.colors.text + '70' }]}>
            Dismissed
          </Text>
        </TouchableOpacity>
      </View>

      {/* Domain Filter Bar */}
      <View style={styles.domainFiltersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.domainFilterScroll}>
          {DOMAIN_FILTERS.map((domain) => {
            const isSelected = selectedDomain === domain;
            return (
              <TouchableOpacity
                key={`dom-${domain}`}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
                    borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                  },
                ]}
                onPress={() => setSelectedDomain(domain)}
              >
                <Text style={[styles.filterChipText, { color: isSelected ? '#FFFFFF' : theme.colors.text }]}>
                  {domain}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Content List */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshMutation.isPending} onRefresh={onRefresh} tintColor={theme.colors.primary} />
        }
      >
        {isLoading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={{ color: theme.colors.text + '80', marginTop: 12 }}>Analyzing intelligence data...</Text>
          </View>
        ) : null}

        {/* Tab 1: For You */}
        {!isLoading && activeTab === 'FOR_YOU' && (
          <View>
            {recommendations.length === 0 && insights.length === 0 ? (
              <View style={[styles.emptyBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <Ionicons name="sparkles-outline" size={36} color={theme.colors.text + '40'} />
                <Text style={[styles.emptyText, { color: theme.colors.text + '80', marginTop: 8 }]}>
                  No active recommendations in this workspace
                </Text>
              </View>
            ) : null}

            {recommendations.map((rec: any) => (
              <View key={`rec-${rec._id || rec.id}`} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.domainBadge, { backgroundColor: theme.colors.primary + '20' }]}>
                    <Text style={[styles.domainBadgeText, { color: theme.colors.primary }]}>{rec.sourceDomain || 'General'}</Text>
                  </View>
                  <Text style={[styles.cardTitle, { color: theme.colors.text }]} numberOfLines={1}>{rec.title}</Text>
                  <TouchableOpacity onPress={() => handleDismiss(rec._id || rec.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                    <Ionicons name="close" size={18} color={theme.colors.text + '60'} />
                  </TouchableOpacity>
                </View>

                {rec.explanation ? (
                  <View style={[styles.explanationCallout, { backgroundColor: theme.colors.primary + '10', borderColor: theme.colors.primary + '30' }]}>
                    <Ionicons name="bulb-outline" size={16} color={theme.colors.primary} style={{ marginRight: 6 }} />
                    <Text style={[styles.explanationText, { color: theme.colors.text }]}>{rec.explanation}</Text>
                  </View>
                ) : (
                  <Text style={[styles.descriptionText, { color: theme.colors.text + 'CC' }]}>{rec.description}</Text>
                )}

                <View style={styles.cardFooter}>
                  <View style={styles.actionButtonGroup}>
                    <TouchableOpacity style={[styles.snoozeBtn, { borderColor: theme.colors.border }]} onPress={() => handleSnooze(rec._id || rec.id)}>
                      <Ionicons name="time-outline" size={14} color={theme.colors.text + '80'} />
                      <Text style={[styles.snoozeText, { color: theme.colors.text + '80' }]}>Snooze (3d)</Text>
                    </TouchableOpacity>
                    {rec.action ? (
                      <TouchableOpacity style={[styles.primaryActionBtn, { backgroundColor: theme.colors.primary }]} onPress={() => handleEntityNav(rec)}>
                        <Text style={styles.primaryActionBtnText}>{rec.action}</Text>
                        <Ionicons name="arrow-forward" size={13} color="#FFFFFF" style={{ marginLeft: 4 }} />
                      </TouchableOpacity>
                    ) : null}
                  </View>
                </View>
              </View>
            ))}

            {insights.map((ins: any) => (
              <View key={`ins-${ins._id || ins.id}`} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.domainBadge, { backgroundColor: '#F59E0B20' }]}>
                    <Text style={[styles.domainBadgeText, { color: '#F59E0B' }]}>{ins.sourceDomain || 'Insight'}</Text>
                  </View>
                  <Text style={[styles.cardTitle, { color: theme.colors.text }]} numberOfLines={1}>{ins.title}</Text>
                  <TouchableOpacity onPress={() => handleDismiss(ins._id || ins.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                    <Ionicons name="close" size={18} color={theme.colors.text + '60'} />
                  </TouchableOpacity>
                </View>

                <Text style={[styles.descriptionText, { color: theme.colors.text + 'CC' }]}>{ins.explanation || ins.description}</Text>

                {ins.action && (
                  <View style={styles.cardFooter}>
                    <View />
                    <TouchableOpacity style={[styles.primaryActionBtn, { backgroundColor: theme.colors.primary }]} onPress={() => handleEntityNav(ins)}>
                      <Text style={styles.primaryActionBtnText}>{ins.action}</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Tab 2: Recommendations */}
        {!isLoading && activeTab === 'RECOMMENDATIONS' && (
          <View>
            {recommendations.map((rec: any) => (
              <View key={`rec-tab-${rec._id || rec.id}`} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <View style={styles.cardHeader}>
                  <View style={[styles.domainBadge, { backgroundColor: theme.colors.primary + '20' }]}>
                    <Text style={[styles.domainBadgeText, { color: theme.colors.primary }]}>{rec.sourceDomain || 'General'}</Text>
                  </View>
                  <Text style={[styles.cardTitle, { color: theme.colors.text }]} numberOfLines={1}>{rec.title}</Text>
                  <TouchableOpacity onPress={() => handleDismiss(rec._id || rec.id)}>
                    <Ionicons name="close" size={18} color={theme.colors.text + '60'} />
                  </TouchableOpacity>
                </View>
                <Text style={[styles.descriptionText, { color: theme.colors.text + 'CC' }]}>{rec.explanation || rec.description}</Text>
                {rec.action ? (
                  <View style={styles.cardFooter}>
                    <View />
                    <TouchableOpacity style={[styles.primaryActionBtn, { backgroundColor: theme.colors.primary }]} onPress={() => handleEntityNav(rec)}>
                      <Text style={styles.primaryActionBtnText}>{rec.action}</Text>
                    </TouchableOpacity>
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        )}

        {/* Tab 3: Patterns */}
        {!isLoading && activeTab === 'PATTERNS' && (
          <View>
            {patterns.length === 0 ? (
              <View style={[styles.emptyBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <Ionicons name="git-network-outline" size={36} color={theme.colors.text + '40'} />
                <Text style={[styles.emptyText, { color: theme.colors.text + '80', marginTop: 8 }]}>No patterns detected yet</Text>
              </View>
            ) : null}

            {patterns.map((pat: any) => (
              <View key={`pat-${pat._id || pat.id}`} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <View style={styles.cardHeader}>
                  <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{pat.title}</Text>
                </View>
                <Text style={[styles.descriptionText, { color: theme.colors.text + 'CC' }]}>{pat.description}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Tab 4: Dismissed */}
        {!isLoading && activeTab === 'DISMISSED' && (
          <View>
            {insights.length === 0 && recommendations.length === 0 ? (
              <View style={[styles.emptyBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <Ionicons name="checkmark-done-outline" size={36} color={theme.colors.text + '40'} />
                <Text style={[styles.emptyText, { color: theme.colors.text + '80', marginTop: 8 }]}>No dismissed items</Text>
              </View>
            ) : null}

            {[...recommendations, ...insights].map((item: any) => (
              <View key={`dsm-${item._id || item.id}`} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border, opacity: 0.8 }]}>
                <View style={styles.cardHeader}>
                  <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{item.title}</Text>
                  <Text style={{ fontSize: 11, color: theme.colors.text + '60' }}>Dismissed</Text>
                </View>
                <Text style={[styles.descriptionText, { color: theme.colors.text + '80' }]}>{item.description}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 20, paddingTop: 50, paddingBottom: 12 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 13, marginTop: 2 },
  tabBar: { flexDirection: 'row', paddingHorizontal: 16, borderBottomWidth: 1 },
  tabItem: { paddingVertical: 10, marginRight: 16 },
  tabText: { fontSize: 14, fontWeight: '600' },
  domainFiltersContainer: { paddingVertical: 8 },
  domainFilterScroll: { paddingHorizontal: 16, gap: 8 },
  filterChip: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 16, borderWidth: 1 },
  filterChipText: { fontSize: 12, fontWeight: '600' },
  scrollContent: { padding: 16, paddingBottom: 60 },
  loadingBox: { padding: 40, alignItems: 'center', justifyContent: 'center' },
  emptyBox: { padding: 32, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 14, fontWeight: '500' },
  card: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 },
  domainBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  domainBadgeText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  cardTitle: { fontSize: 15, fontWeight: '600', flex: 1 },
  explanationCallout: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 10, borderWidth: 1, marginVertical: 8 },
  explanationText: { fontSize: 12, lineHeight: 16, flex: 1 },
  descriptionText: { fontSize: 13, lineHeight: 18, marginVertical: 6 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  actionButtonGroup: { flexDirection: 'row', gap: 8, justifyContent: 'flex-end', flex: 1 },
  snoozeBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, gap: 4 },
  snoozeText: { fontSize: 12, fontWeight: '600' },
  primaryActionBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  primaryActionBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});
