import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, FlatList } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useTimeline } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { NavigationResolver } from '../../search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';

const DOMAIN_FILTERS = ['All', 'Travel', 'Vehicle', 'Personal', 'Memories', 'Finance', 'Food', 'Documents', 'Workflows'];

export function TimelineHomeScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const [selectedDomain, setSelectedDomain] = useState('All');
  const { data: timelineEvents, isLoading, isError, refetch, isRefetching } = useTimeline();

  const events = Array.isArray(timelineEvents) ? timelineEvents : [];

  const filteredEvents = useMemo(() => {
    if (selectedDomain === 'All') return events;
    return events.filter((e: any) => 
      (e.domain && e.domain.toLowerCase() === selectedDomain.toLowerCase()) ||
      (e.type && e.type.toLowerCase().includes(selectedDomain.toLowerCase()))
    );
  }, [events, selectedDomain]);

  const groupedEvents = useMemo(() => {
    const today = new Date().toDateString();
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = yesterdayDate.toDateString();

    const groups: { [key: string]: any[] } = {
      Today: [],
      Yesterday: [],
      Earlier: [],
    };

    filteredEvents.forEach((evt: any) => {
      const evtDate = new Date(evt.date || evt.timestamp || Date.now()).toDateString();
      if (evtDate === today) {
        groups.Today.push(evt);
      } else if (evtDate === yesterday) {
        groups.Yesterday.push(evt);
      } else {
        groups.Earlier.push(evt);
      }
    });

    return groups;
  }, [filteredEvents]);

  const handleCardPress = (evt: any) => {
    if (evt.metadata?.navigation) {
      NavigationResolver.navigate(navigation, evt.metadata.navigation);
    } else if (evt.entityId && evt.entityType) {
      NavigationResolver.navigate(navigation, { entityType: evt.entityType, entityId: evt.entityId });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Timeline</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          Chronological activity feed across all domains
        </Text>
      </View>

      <View style={styles.filtersWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersContent}>
          {DOMAIN_FILTERS.map(f => (
            <TouchableOpacity
              key={f}
              style={[
                styles.filterChip,
                {
                  backgroundColor: selectedDomain === f ? theme.colors.primary : theme.colors.card,
                  borderColor: selectedDomain === f ? theme.colors.primary : theme.colors.border
                }
              ]}
              onPress={() => setSelectedDomain(f)}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: selectedDomain === f ? '#FFFFFF' : theme.colors.text }
                ]}
              >
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={theme.colors.primary} />
        }
      >
        {isLoading && (
          <View style={styles.centerBox}>
            <Text style={{ color: theme.colors.text + '80' }}>Loading activity feed...</Text>
          </View>
        )}

        {isError && (
          <View style={styles.centerBox}>
            <Text style={{ color: theme.colors.danger }}>Failed to load timeline. Pull down to retry.</Text>
          </View>
        )}

        {!isLoading && filteredEvents.length === 0 && (
          <View style={[styles.emptyBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <Ionicons name="time-outline" size={40} color={theme.colors.text + '40'} />
            <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No Activity Recorded</Text>
            <Text style={[styles.emptySubtitle, { color: theme.colors.text + '80' }]}>
              {selectedDomain === 'All'
                ? 'Activity events from Travel, Garage, Finance, and Memories will appear here.'
                : `No events recorded in the ${selectedDomain} domain.`}
            </Text>
          </View>
        )}

        {Object.entries(groupedEvents).map(([section, items]) => {
          if (items.length === 0) return null;
          return (
            <View key={section} style={styles.sectionBlock}>
              <Text style={[styles.sectionHeading, { color: theme.colors.primary }]}>{section}</Text>
              {items.map((evt: any) => (
                <TouchableOpacity
                  key={evt.id || evt._id}
                  style={[styles.eventCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                  onPress={() => handleCardPress(evt)}
                >
                  <View style={[styles.stemIndicator, { backgroundColor: theme.colors.primary }]} />
                  <View style={styles.cardBody}>
                    <View style={styles.cardHeaderRow}>
                      <Text style={[styles.eventTitle, { color: theme.colors.text }]} numberOfLines={1}>
                        {evt.title || evt.summary || 'Timeline Event'}
                      </Text>
                      {evt.importance === 'High' && (
                        <Ionicons name="alert-circle" size={16} color={theme.colors.danger} />
                      )}
                    </View>
                    {evt.description ? (
                      <Text style={[styles.eventDesc, { color: theme.colors.text + 'CC' }]} numberOfLines={2}>
                        {evt.description}
                      </Text>
                    ) : null}
                    <View style={styles.metaRow}>
                      <Text style={[styles.metaText, { color: theme.colors.text + '80' }]}>
                        {evt.domain || evt.type || 'Activity'}
                      </Text>
                      <Text style={[styles.metaDot, { color: theme.colors.text + '40' }]}>•</Text>
                      <Text style={[styles.metaText, { color: theme.colors.text + '80' }]}>
                        {new Date(evt.date || evt.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={theme.colors.text + '40'} />
                </TouchableOpacity>
              ))}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

export function TimelineDetailsScreen({ route }: any) {
  const { theme } = useAppTheme();
  const { event } = route.params || {};

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background, padding: 24, paddingTop: 60 }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>{event?.title || 'Event Details'}</Text>
      <Text style={{ color: theme.colors.text + '80', marginTop: 8 }}>{event?.description || 'No additional details.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 56, paddingBottom: 12 },
  title: { fontSize: 28, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 4 },
  filtersWrapper: { paddingVertical: 8 },
  filtersContent: { paddingHorizontal: 20, gap: 8 },
  filterChip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  filterText: { fontSize: 13, fontWeight: '600' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  centerBox: { padding: 40, alignItems: 'center' },
  emptyBox: { padding: 32, borderRadius: 16, borderWidth: 1, alignItems: 'center', marginVertical: 20 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 12 },
  emptySubtitle: { fontSize: 13, textAlign: 'center', marginTop: 6, lineHeight: 18 },
  sectionBlock: { marginBottom: 20 },
  sectionHeading: { fontSize: 14, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 },
  eventCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 10 },
  stemIndicator: { width: 4, height: 36, borderRadius: 2, marginRight: 12 },
  cardBody: { flex: 1 },
  cardHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 },
  eventTitle: { fontSize: 15, fontWeight: '600', flex: 1 },
  eventDesc: { fontSize: 13, marginBottom: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { fontSize: 11, fontWeight: '500' },
  metaDot: { fontSize: 11 }
});
