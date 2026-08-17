import React from 'react';
import { ScrollView, View, Text, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useInsights, useRecommendations, useIntelligenceRefresh, useDismissInsight } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { NavigationResolver } from '../../search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';

export function IntelligenceScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: insightsData, isLoading: isInsightsLoading, refetch: refetchInsights } = useInsights();
  const { data: recData, isLoading: isRecLoading, refetch: refetchRecs } = useRecommendations();
  const refreshMutation = useIntelligenceRefresh();
  const dismissMutation = useDismissInsight();

  const onRefresh = async () => {
    await refreshMutation.mutateAsync();
    await Promise.all([refetchInsights(), refetchRecs()]);
  };

  const handleDismiss = async (id: string) => {
    await dismissMutation.mutateAsync(id);
  };

  const handleEntityNav = (item: any) => {
    if (item.metadata?.navigation) {
      NavigationResolver.navigate(navigation, item.metadata.navigation);
    } else if (item.entityId && item.entityType) {
      NavigationResolver.navigate(navigation, { entityType: item.entityType, entityId: item.entityId });
    }
  };

  const isLoading = isInsightsLoading || isRecLoading;
  const insights = Array.isArray(insightsData?.data) ? insightsData.data : (Array.isArray(insightsData) ? insightsData : []);
  const recommendations = Array.isArray(recData?.data) ? recData.data : (Array.isArray(recData) ? recData : []);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Intelligence Hub</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          Proactive AI insights, life recommendations, and pattern detection
        </Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl refreshing={refreshMutation.isPending} onRefresh={onRefresh} tintColor={theme.colors.primary} />
        }
      >
        <View style={styles.content}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Proactive Recommendations</Text>
          {isLoading && (
            <View style={styles.loadingBox}>
              <Text style={{ color: theme.colors.text + '80' }}>Analyzing recommendations...</Text>
            </View>
          )}

          {!isLoading && recommendations.length === 0 && (
            <View style={[styles.emptyBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Ionicons name="star-outline" size={32} color={theme.colors.text + '40'} />
              <Text style={[styles.emptyText, { color: theme.colors.text + '80' }]}>No pending recommendations.</Text>
            </View>
          )}

          {recommendations.map((rec: any) => (
            <TouchableOpacity 
              key={rec.id || rec._id} 
              style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
              onPress={() => handleEntityNav(rec)}
              activeOpacity={0.8}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.iconBox, { backgroundColor: theme.colors.primary + '15' }]}>
                  <Ionicons name="star" size={20} color={theme.colors.primary} />
                </View>
                <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{rec.title}</Text>
                <TouchableOpacity onPress={() => handleDismiss(rec._id || rec.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                  <Ionicons name="close" size={20} color={theme.colors.text + '60'} />
                </TouchableOpacity>
              </View>
              <Text style={{ color: theme.colors.text + 'CC', marginTop: 8, fontSize: 13, lineHeight: 18 }}>
                {rec.description}
              </Text>
              <View style={styles.metaRow}>
                <Text style={[styles.metaTag, { color: theme.colors.primary }]}>
                  Priority: {rec.priority || 'Medium'}
                </Text>
                <Text style={{ color: theme.colors.text + '40' }}>•</Text>
                <Text style={{ color: theme.colors.text + '80', fontSize: 11 }}>
                  Source: {rec.sourceDomain || 'General'}
                </Text>
                {rec.entityId ? (
                  <View style={styles.navIndicator}>
                    <Text style={{ color: theme.colors.primary, fontSize: 11, fontWeight: '600' }}>View Entity →</Text>
                  </View>
                ) : null}
              </View>
            </TouchableOpacity>
          ))}

          <Text style={[styles.sectionTitle, { color: theme.colors.text, marginTop: 24 }]}>Pattern Insights & Trends</Text>
          {!isLoading && insights.length === 0 && (
            <View style={[styles.emptyBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Ionicons name="bulb-outline" size={32} color={theme.colors.text + '40'} />
              <Text style={[styles.emptyText, { color: theme.colors.text + '80' }]}>No anomalies or insights detected.</Text>
            </View>
          )}

          {insights.map((insight: any) => (
            <TouchableOpacity 
              key={insight.id || insight._id} 
              style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
              onPress={() => handleEntityNav(insight)}
              activeOpacity={0.8}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.iconBox, { backgroundColor: '#F59E0B20' }]}>
                  <Ionicons name="bulb" size={20} color="#F59E0B" />
                </View>
                <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{insight.title}</Text>
                <TouchableOpacity onPress={() => handleDismiss(insight._id || insight.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                  <Ionicons name="close" size={20} color={theme.colors.text + '60'} />
                </TouchableOpacity>
              </View>
              <Text style={{ color: theme.colors.text + 'CC', marginTop: 8, fontSize: 13, lineHeight: 18 }}>
                {insight.description}
              </Text>
              <View style={styles.metaRow}>
                <Text style={[styles.metaTag, { color: '#F59E0B' }]}>
                  Severity: {insight.severity || 'Normal'}
                </Text>
                <Text style={{ color: theme.colors.text + '40' }}>•</Text>
                <Text style={{ color: theme.colors.text + '80', fontSize: 11 }}>
                  Domain: {insight.sourceDomain || 'System'}
                </Text>
                {insight.entityId ? (
                  <View style={styles.navIndicator}>
                    <Text style={{ color: theme.colors.primary, fontSize: 11, fontWeight: '600' }}>View Entity →</Text>
                  </View>
                ) : null}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 56, paddingBottom: 12 },
  title: { fontSize: 28, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 4 },
  scroll: { paddingBottom: 40 },
  content: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  loadingBox: { padding: 24, alignItems: 'center' },
  emptyBox: { padding: 24, borderRadius: 14, borderWidth: 1, alignItems: 'center', marginBottom: 16 },
  emptyText: { fontSize: 13, marginTop: 8 },
  card: { padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 14 },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  cardTitle: { fontSize: 15, fontWeight: 'bold', flex: 1 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 8 },
  metaTag: { fontSize: 11, fontWeight: '700' },
  navIndicator: { marginLeft: 'auto' }
});
