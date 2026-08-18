import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useInsights, useRecommendations } from '@/modules/intelligence/api/hooks';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  domain?: string;
  entityId?: string;
  title?: string;
}

export function EntityInsightsSection({ domain, entityId, title = 'Relevant Insights & Recommendations' }: Props) {
  const { theme } = useAppTheme();
  const { data: insightsData, isLoading: isInsightsLoading } = useInsights();
  const { data: recsData, isLoading: isRecsLoading } = useRecommendations();

  const filteredInsights = React.useMemo(() => {
    const raw = Array.isArray(insightsData) ? insightsData : ((insightsData as any)?.data || []);
    if (!domain) return raw.slice(0, 2);
    return raw.filter((i: any) =>
      (i.domain && i.domain.toLowerCase() === domain.toLowerCase()) ||
      (i.sourceDomain && i.sourceDomain.toLowerCase() === domain.toLowerCase()) ||
      (i.category && i.category.toLowerCase() === domain.toLowerCase())
    ).slice(0, 2);
  }, [insightsData, domain]);

  const filteredRecs = React.useMemo(() => {
    const raw = Array.isArray(recsData) ? recsData : ((recsData as any)?.data || []);
    if (!domain) return raw.slice(0, 2);
    return raw.filter((r: any) =>
      (r.domain && r.domain.toLowerCase() === domain.toLowerCase()) ||
      (r.sourceDomain && r.sourceDomain.toLowerCase() === domain.toLowerCase()) ||
      (r.category && r.category.toLowerCase() === domain.toLowerCase())
    ).slice(0, 2);
  }, [recsData, domain]);

  const totalItems = [...filteredInsights, ...filteredRecs];

  if (isInsightsLoading || isRecsLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color={theme.colors.primary} />
      </View>
    );
  }

  if (totalItems.length === 0) {
    return null; // Gracefully hide when no domain insights exist
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{title}</Text>
      {totalItems.map((item: any, idx: number) => (
        <View
          key={item.id || item._id || String(idx)}
          style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        >
          <View style={styles.headerRow}>
            <Ionicons name="bulb-outline" size={16} color={theme.colors.warning || '#f59e0b'} />
            <Text style={[styles.itemTitle, { color: theme.colors.text }]}>
              {item.title || item.type || 'Insight'}
            </Text>
          </View>
          <Text style={[styles.itemContent, { color: theme.colors.text + '90' }]}>
            {item.description || item.content || item.summary || item.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 16 },
  loadingContainer: { padding: 12, alignItems: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  card: { padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  itemTitle: { fontSize: 13, fontWeight: '600' },
  itemContent: { fontSize: 12, lineHeight: 17 },
});
