import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/ThemeProvider';
import { ReminderBadge } from './ReminderBadge';
import { IReminder } from '@/shared/types';

interface EventCardProps {
  title: string;
  startDate: Date;
  endDate: Date;
  location?: string;
  allDay: boolean;
  color: string;
  reminder?: IReminder;
  onPress?: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({ title, startDate, endDate, location, allDay, color, reminder, onPress }) => {
  const { theme } = useAppTheme();

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: theme.colors.card, borderLeftColor: color }]} onPress={onPress}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
        <View style={styles.detailsRow}>
          <MaterialIcons name="schedule" size={16} color={theme.colors.text + '80'} />
          <Text style={[styles.detailText, { color: theme.colors.text + '90' }]}>
            {allDay ? 'All Day' : `${new Date(startDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${new Date(endDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
          </Text>
        </View>
        {location && (
          <View style={styles.detailsRow}>
            <MaterialIcons name="location-on" size={16} color={theme.colors.text + '80'} />
            <Text style={[styles.detailText, { color: theme.colors.text + '90' }]}>{location}</Text>
          </View>
        )}
        {reminder && <ReminderBadge reminder={reminder} />}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 6,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  detailText: {
    fontSize: 14,
    marginLeft: 6,
  }
});
