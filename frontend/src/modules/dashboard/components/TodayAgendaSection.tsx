import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useTimeline } from '@/modules/timeline/api/hooks';
import { useProductivity } from '@/modules/productivity/hooks/useProductivity';
import { NavigationResolver } from '@/modules/search/navigation/NavigationResolver';

interface AgendaItemData {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  dotColor: string;
  iconName: string;
  iconColor: string;
  navigationMeta?: any;
}

const DEFAULT_AGENDA: AgendaItemData[] = [
  {
    id: 'ag_1',
    time: '7:00 PM',
    title: 'Productivity Session',
    subtitle: 'Deep work • 90 min',
    dotColor: '#3B82F6',
    iconName: 'disc-outline',
    iconColor: '#60A5FA',
  },
  {
    id: 'ag_2',
    time: '8:30 PM',
    title: 'Gym & Workout',
    subtitle: 'Upper Body Focus',
    dotColor: '#10B981',
    iconName: 'barbell-outline',
    iconColor: '#34D399',
  },
  {
    id: 'ag_3',
    time: '10:00 PM',
    title: 'Read Before Sleep',
    subtitle: '20 pages',
    dotColor: '#F59E0B',
    iconName: 'book-outline',
    iconColor: '#FBBF24',
  },
];

interface TodayAgendaSectionProps {
  onAddPress?: () => void;
}

export function TodayAgendaSection({ onAddPress }: TodayAgendaSectionProps) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: timelineData } = useTimeline();
  const { useEvents } = useProductivity();
  const { data: eventsData } = useEvents();

  const getMappedAgenda = (): AgendaItemData[] => {
    if (Array.isArray(eventsData) && eventsData.length > 0) {
      return eventsData.slice(0, 3).map((evt: any, index: number) => {
        const dotColors = ['#3B82F6', '#10B981', '#F59E0B'];
        const iconNames = ['disc-outline', 'barbell-outline', 'book-outline'];
        const color = dotColors[index % dotColors.length];
        const icon = iconNames[index % iconNames.length];
        return {
          id: evt._id || evt.id || `evt_${index}`,
          time: evt.time || evt.startTime || '7:00 PM',
          title: evt.title || 'Scheduled Event',
          subtitle: evt.description || evt.location || 'LifeOS Calendar',
          dotColor: color,
          iconName: icon,
          iconColor: color,
        };
      });
    }

    if (Array.isArray(timelineData) && timelineData.length > 0) {
      return timelineData.slice(0, 3).map((evt: any, index: number) => {
        const dotColors = ['#3B82F6', '#10B981', '#F59E0B'];
        const iconNames = ['disc-outline', 'barbell-outline', 'book-outline'];
        const color = dotColors[index % dotColors.length];
        const icon = iconNames[index % iconNames.length];
        return {
          id: evt._id || evt.id || `tl_${index}`,
          time: evt.time || new Date(evt.date || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          title: evt.title || evt.summary || 'Timeline Event',
          subtitle: evt.subtitle || `${evt.domain || 'Activity'} • Today`,
          dotColor: color,
          iconName: icon,
          iconColor: color,
          navigationMeta: evt.metadata?.navigation,
        };
      });
    }

    return DEFAULT_AGENDA;
  };

  const agendaItems = getMappedAgenda();

  const handleItemPress = (item: AgendaItemData) => {
    if (item.navigationMeta) {
      NavigationResolver.navigate(navigation, item.navigationMeta);
    } else {
      navigation.navigate('TimelineHomeScreen');
    }
  };

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Today's Agenda</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('TimelineHomeScreen')}
          accessibilityRole="button"
          accessibilityLabel="View all agenda items"
        >
          <Text style={styles.viewAllText}>View all</Text>
        </TouchableOpacity>
      </View>

      {/* Agenda Card */}
      <View style={styles.agendaCard}>
        {agendaItems.map((item, index) => {
          const isLast = index === agendaItems.length - 1;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.itemRow, !isLast && styles.itemBorder]}
              onPress={() => handleItemPress(item)}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={`${item.time}: ${item.title}`}
            >
              {/* Time with Color Dot */}
              <View style={styles.timeWrapper}>
                <View style={[styles.dot, { backgroundColor: item.dotColor }]} />
                <Text style={[styles.timeText, { color: item.dotColor }]}>
                  {item.time}
                </Text>
              </View>

              {/* Title & Subtitle */}
              <View style={styles.detailsWrapper}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.itemSubtitle} numberOfLines={1}>
                  {item.subtitle}
                </Text>
              </View>

              {/* Right Action Icon */}
              <View style={styles.iconWrapper}>
                <Ionicons
                  name={item.iconName as any}
                  size={20}
                  color={item.iconColor}
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.2,
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6',
  },
  agendaCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.07)',
    overflow: 'hidden',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    minHeight: 56,
  },
  itemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  timeWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 84,
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  timeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  detailsWrapper: {
    flex: 1,
    paddingHorizontal: 8,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  itemSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.55)',
    marginTop: 2,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
