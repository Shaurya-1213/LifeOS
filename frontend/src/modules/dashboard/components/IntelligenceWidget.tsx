import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useIntelligenceDashboard, useDismissInsight } from '../../intelligence/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NavigationResolver } from '../../search/navigation/NavigationResolver';

export function IntelligenceWidget() {
  const { theme } = useAppTheme();
  const { data, isLoading, error } = useIntelligenceDashboard();
  const dismissMutation = useDismissInsight();
  const navigation = useNavigation<any>();

  if (isLoading) {
    return (
      <View style={[styles.loadingBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={{ color: theme.colors.text + '80' }}>Analyzing insights & patterns...</Text>
      </View>
    );
  }

  if (error) {
    return null;
  }

  const insights = Array.isArray(data?.insights) ? data.insights : [];
  const recommendations = Array.isArray(data?.recommendations) ? data.recommendations : [];

  if (insights.length === 0 && recommendations.length === 0) {
    return (
      <TouchableOpacity 
        style={[styles.emptyContainer, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        onPress={() => navigation.navigate('Intelligence')}
      >
        <Ionicons name="sparkles" size={18} color={theme.colors.primary} />
        <Text style={{ color: theme.colors.text + '80', marginLeft: 10, fontSize: 13 }}>You're all caught up! No active recommendations.</Text>
      </TouchableOpacity>
    );
  }

  const handleEntityNav = (item: any) => {
    if (item.navigationMetadata) {
      NavigationResolver.navigate(navigation, item.navigationMetadata);
    } else if (item.entityId && item.entityType) {
      NavigationResolver.navigate(navigation, { entityType: item.entityType, entityId: item.entityId });
    } else {
      navigation.navigate('Intelligence');
    }
  };

  const handleDismiss = (id: string) => {
    dismissMutation.mutate(id);
  };

  return (
    <View>
      {recommendations.slice(0, 2).map((rec: any) => (
        <View
          key={rec.id || rec._id}
          style={[styles.widget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        >
          <View style={styles.topRow}>
            <View style={styles.titleRow}>
              <View style={[styles.domainBadge, { backgroundColor: theme.colors.primary + '20' }]}>
                <Text style={[styles.domainBadgeText, { color: theme.colors.primary }]}>
                  {rec.sourceDomain || 'General'}
                </Text>
              </View>
              <Text style={[styles.recTitle, { color: theme.colors.text }]} numberOfLines={1}>
                {rec.title}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => handleDismiss(rec._id || rec.id)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="close" size={18} color={theme.colors.text + '60'} />
            </TouchableOpacity>
          </View>

          {rec.explanation ? (
            <Text style={[styles.explanationText, { color: theme.colors.text + '90' }]} numberOfLines={2}>
              {rec.explanation}
            </Text>
          ) : (
            <Text style={[styles.descText, { color: theme.colors.text + '80' }]} numberOfLines={2}>
              {rec.description}
            </Text>
          )}

          <View style={styles.bottomRow}>
            <Text style={[styles.priorityText, { color: rec.priorityLevel >= 4 ? '#EF4444' : theme.colors.primary }]}>
              {rec.priorityLevel >= 4 ? '⚡ High Priority' : 'Recommended'}
            </Text>
            {rec.action ? (
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => handleEntityNav(rec)}
              >
                <Text style={styles.actionButtonText}>{rec.action}</Text>
                <Ionicons name="arrow-forward" size={12} color="#FFFFFF" style={{ marginLeft: 4 }} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      ))}

      {insights.slice(0, 1).map((insight: any) => (
        <View
          key={insight.id || insight._id}
          style={[styles.widget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        >
          <View style={styles.topRow}>
            <View style={styles.titleRow}>
              <View style={[styles.domainBadge, { backgroundColor: '#F59E0B20' }]}>
                <Text style={[styles.domainBadgeText, { color: '#F59E0B' }]}>
                  {insight.sourceDomain || 'Insight'}
                </Text>
              </View>
              <Text style={[styles.recTitle, { color: theme.colors.text }]} numberOfLines={1}>
                {insight.title}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => handleDismiss(insight._id || insight.id)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="close" size={18} color={theme.colors.text + '60'} />
            </TouchableOpacity>
          </View>

          <Text style={[styles.explanationText, { color: theme.colors.text + '90' }]} numberOfLines={2}>
            {insight.explanation || insight.description}
          </Text>

          {insight.action && (
            <View style={styles.bottomRow}>
              <View />
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => handleEntityNav(insight)}
              >
                <Text style={styles.actionButtonText}>{insight.action}</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  widget: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  loadingBox: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12, alignItems: 'center' },
  emptyContainer: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  domainBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  domainBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  recTitle: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  explanationText: {
    fontSize: 12,
    lineHeight: 16,
    marginVertical: 6,
  },
  descText: {
    fontSize: 12,
    lineHeight: 16,
    marginVertical: 6,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '700',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});
