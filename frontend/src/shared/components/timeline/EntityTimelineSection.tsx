import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useTimeline } from '@/modules/timeline/api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NavigationResolver } from '@/modules/search/navigation/NavigationResolver';

interface Props {
  entityId: string;
  entityType?: string;
  title?: string;
}

export function EntityTimelineSection({ entityId, entityType, title = 'Activity Timeline' }: Props) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: timelineData, isLoading } = useTimeline();

  const events = React.useMemo(() => {
    if (!timelineData?.events) return [];
    return timelineData.events.filter((e: any) =>
      (e.entityId && e.entityId === entityId) ||
      (e.metadata?.entityId && e.metadata.entityId === entityId) ||
      (entityType && e.category?.toLowerCase() === entityType.toLowerCase())
    ).slice(0, 5);
  }, [timelineData, entityId, entityType]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color={theme.colors.primary} />
      </View>
    );
  }

  if (events.length === 0) {
    return null; // Gracefully hide when no events
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{title}</Text>
      {events.map((evt: any, idx: number) => {
        const hasNav = !!evt.metadata?.navigation;
        return (
          <TouchableOpacity
            key={evt.id || String(idx)}
            style={[styles.eventRow, { borderColor: theme.colors.border }]}
            onPress={() => hasNav && NavigationResolver.navigate(navigation, evt.metadata.navigation)}
            disabled={!hasNav}
            activeOpacity={0.7}
          >
            <View style={[styles.dot, { backgroundColor: theme.colors.primary }]} />
            <View style={styles.content}>
              <Text style={[styles.eventTitle, { color: theme.colors.text }]}>{evt.title}</Text>
              {evt.description ? (
                <Text style={[styles.eventDesc, { color: theme.colors.text + '80' }]} numberOfLines={2}>
                  {evt.description}
                </Text>
              ) : null}
              <Text style={[styles.eventDate, { color: theme.colors.text + '60' }]}>
                {new Date(evt.timestamp || evt.date).toLocaleDateString()}
              </Text>
            </View>
            {hasNav && <Ionicons name="chevron-forward" size={14} color={theme.colors.text + '40'} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 16 },
  loadingContainer: { padding: 12, alignItems: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 10 },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderLeftWidth: 2,
    paddingLeft: 12,
    marginLeft: 6,
    marginBottom: 8,
  },
  dot: { width: 8, height: 8, borderRadius: 4, position: 'absolute', left: -5 },
  content: { flex: 1 },
  eventTitle: { fontSize: 14, fontWeight: '600', marginBottom: 2 },
  eventDesc: { fontSize: 12, marginBottom: 2 },
  eventDate: { fontSize: 11 },
});
