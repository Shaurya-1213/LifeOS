import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/ThemeProvider';
import { IReminder } from '@/shared/types';
import { ReminderType } from '@/shared/constants/enums';

interface ReminderBadgeProps {
  reminder?: IReminder;
}

export const ReminderBadge: React.FC<ReminderBadgeProps> = ({ reminder }) => {
  const { theme } = useAppTheme();

  if (!reminder || !reminder.enabled) return null;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.primary + '20' }]}>
      <MaterialIcons name="notifications" size={14} color={theme.colors.primary} />
      <Text style={[styles.text, { color: theme.colors.primary }]}>
        {reminder.type === ReminderType.ONE_TIME ? 'One Time' : reminder.type}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  text: {
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '500',
  }
});
