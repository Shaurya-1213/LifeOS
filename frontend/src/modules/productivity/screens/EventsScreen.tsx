import React from 'react';
import { View, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useProductivity } from '../hooks/useProductivity';
import { EventCard } from '../components/EventCard';
import { SectionHeader } from '../components/SectionHeader';

export function EventsScreen() {
  const { theme } = useAppTheme();
  const { useEvents } = useProductivity();
  const { data: events, isLoading } = useEvents();

  if (isLoading || !events) {
    return (
      <RootLayout scrollable>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </RootLayout>
    );
  }

  const upcomingEvents = events.filter(e => new Date(e.endDate) > new Date());
  const pastEvents = events.filter(e => new Date(e.endDate) <= new Date());

  return (
    <RootLayout scrollable>
      <ScrollView>
        <SectionHeader title="Upcoming Events" actionTitle="Add" />
        <View style={styles.container}>
          {upcomingEvents.map(event => (
            <EventCard
              key={event._id}
              title={event.title}
              startDate={new Date(event.startDate)}
              endDate={new Date(event.endDate)}
              location={event.location}
              allDay={event.allDay}
              color={theme.colors[event.color as keyof typeof theme.colors] || theme.colors.primary}
              reminder={event.reminder}
            />
          ))}
        </View>

        {pastEvents.length > 0 && (
          <>
            <SectionHeader title="Past Events" />
            <View style={styles.container}>
              {pastEvents.map(event => (
                <EventCard
                  key={event._id}
                  title={event.title}
                  startDate={new Date(event.startDate)}
                  endDate={new Date(event.endDate)}
                  location={event.location}
                  allDay={event.allDay}
                  color={theme.colors[event.color as keyof typeof theme.colors] || theme.colors.primary}
                />
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 400
  },
  container: {
    paddingHorizontal: 16,
  }
});
