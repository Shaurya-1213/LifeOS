import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useDailyBrief } from '../../intelligence/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NavigationResolver } from '../../search/navigation/NavigationResolver';

export function DailyBriefWidget() {
  const { theme } = useAppTheme();
  const { data: brief, isLoading } = useDailyBrief();
  const navigation = useNavigation<any>();

  if (isLoading || !brief) {
    return null;
  }

  const handleActionPress = () => {
    if (brief.topRecommendation?.navigationMetadata) {
      NavigationResolver.navigate(navigation, brief.topRecommendation.navigationMetadata);
    } else {
      navigation.navigate('Intelligence');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.headerRow}>
        <View style={styles.greetingBox}>
          <Text style={[styles.greetingText, { color: theme.colors.text }]}>{brief.greeting}</Text>
          <Text style={[styles.dateText, { color: theme.colors.text + '80' }]}>{brief.date}</Text>
        </View>
        <Ionicons name="sunny-outline" size={24} color="#F59E0B" />
      </View>

      {/* Metrics Row */}
      <View style={styles.metricsRow}>
        <View style={[styles.metricChip, { backgroundColor: theme.colors.primary + '15' }]}>
          <Ionicons name="calendar-outline" size={14} color={theme.colors.primary} />
          <Text style={[styles.metricText, { color: theme.colors.primary }]}>
            {brief.timelineCount} event{brief.timelineCount !== 1 ? 's' : ''} today
          </Text>
        </View>

        {brief.unreadNotificationCount > 0 && (
          <View style={[styles.metricChip, { backgroundColor: '#EF444415' }]}>
            <Ionicons name="notifications-outline" size={14} color="#EF4444" />
            <Text style={[styles.metricText, { color: '#EF4444' }]}>
              {brief.unreadNotificationCount} urgent alert{brief.unreadNotificationCount !== 1 ? 's' : ''}
            </Text>
          </View>
        )}

        {brief.unfinishedPrioritiesCount > 0 && (
          <View style={[styles.metricChip, { backgroundColor: '#F59E0B15' }]}>
            <Ionicons name="checkbox-outline" size={14} color="#F59E0B" />
            <Text style={[styles.metricText, { color: '#F59E0B' }]}>
              {brief.unfinishedPrioritiesCount} open task{brief.unfinishedPrioritiesCount !== 1 ? 's' : ''}
            </Text>
          </View>
        )}
      </View>

      {/* Top Actionable Recommendation Highlight */}
      {brief.topRecommendation && (
        <View style={[styles.recommendationHighlight, { backgroundColor: theme.colors.background + '80', borderColor: theme.colors.border }]}>
          <View style={styles.recHeader}>
            <View style={[styles.domainBadge, { backgroundColor: theme.colors.primary + '20' }]}>
              <Text style={[styles.domainText, { color: theme.colors.primary }]}>
                {brief.topRecommendation.domain}
              </Text>
            </View>
            <Text style={[styles.recTitle, { color: theme.colors.text }]} numberOfLines={1}>
              {brief.topRecommendation.title}
            </Text>
          </View>

          {brief.topRecommendation.explanation ? (
            <Text style={[styles.explanationText, { color: theme.colors.text + '90' }]} numberOfLines={2}>
              {brief.topRecommendation.explanation}
            </Text>
          ) : null}

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: theme.colors.primary }]}
              onPress={handleActionPress}
              activeOpacity={0.8}
            >
              <Text style={styles.actionBtnText}>
                {brief.topRecommendation.action || 'Take Action'}
              </Text>
              <Ionicons name="arrow-forward" size={14} color="#FFFFFF" style={{ marginLeft: 4 }} />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginVertical: 8,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  greetingBox: {
    flex: 1,
  },
  greetingText: {
    fontSize: 18,
    fontWeight: '700',
  },
  dateText: {
    fontSize: 12,
    marginTop: 2,
  },
  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  metricChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 6,
  },
  metricText: {
    fontSize: 12,
    fontWeight: '600',
  },
  recommendationHighlight: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  recHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  domainBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  domainText: {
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
    marginBottom: 10,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
