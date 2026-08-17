import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTimeline } from '../../timeline/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { NavigationResolver } from '../../search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';

export function TimelineWidget() {
  const { theme } = useAppTheme();
  const { data, isLoading, error } = useTimeline();
  const navigation = useNavigation<any>();

  if (isLoading) {
    return (
      <View style={[styles.loadingBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={{ color: theme.colors.text + '80' }}>Loading Timeline...</Text>
      </View>
    );
  }

  if (error) {
    return null;
  }

  const events = Array.isArray(data) ? data : [];

  if (events.length === 0) {
    return (
      <TouchableOpacity 
        style={[styles.emptyContainer, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        onPress={() => navigation.navigate('Timeline')}
      >
        <Ionicons name="time-outline" size={20} color={theme.colors.primary} />
        <Text style={{ color: theme.colors.text + '80', marginLeft: 10, fontSize: 13 }}>No timeline events today. Tap to view full activity feed.</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View>
      {events.slice(0, 3).map((evt: any) => (
        <TouchableOpacity 
          key={evt.id || evt._id} 
          style={[styles.timelineWidget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => {
            if (evt.metadata?.navigation) {
              NavigationResolver.navigate(navigation, evt.metadata.navigation);
            } else if (evt.entityId && evt.entityType) {
              NavigationResolver.navigate(navigation, { entityType: evt.entityType, entityId: evt.entityId });
            } else {
              navigation.navigate('Timeline');
            }
          }}
        >
          <View style={[styles.timelineStem, { backgroundColor: theme.colors.primary }]} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: '600' }} numberOfLines={1}>
              {evt.title || evt.summary || 'Timeline Event'}
            </Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 11, marginTop: 2 }}>
              {evt.type || evt.domain || 'Activity'} • {new Date(evt.date || evt.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>
          {evt.importance === 'High' && <Ionicons name="alert-circle" size={16} color={theme.colors.danger} />}
          <Ionicons name="chevron-forward" size={16} color={theme.colors.text + '60'} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  timelineWidget: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  loadingBox: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12, alignItems: 'center' },
  timelineStem: { width: 6, height: 28, borderRadius: 3 },
  emptyContainer: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 }
});
