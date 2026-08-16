import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

interface CalendarCellProps {
  date: number;
  isToday: boolean;
  isSelected: boolean;
  hasTasks: boolean;
  hasEvents: boolean;
  hasBirthdays: boolean;
  onPress: () => void;
}

export const CalendarCell: React.FC<CalendarCellProps> = ({ date, isToday, isSelected, hasTasks, hasEvents, hasBirthdays, onPress }) => {
  const { theme } = useAppTheme();

  return (
    <TouchableOpacity 
      style={[
        styles.cell, 
        isSelected && { backgroundColor: theme.colors.primary },
        isToday && !isSelected && { borderColor: theme.colors.primary, borderWidth: 1 }
      ]} 
      onPress={onPress}
    >
      <Text style={[
        styles.dateText, 
        { color: isSelected ? '#FFFFFF' : theme.colors.text },
        isToday && !isSelected && { color: theme.colors.primary, fontWeight: 'bold' }
      ]}>
        {date}
      </Text>
      <View style={styles.indicators}>
        {hasTasks && <View style={[styles.dot, { backgroundColor: theme.colors.warning }]} />}
        {hasEvents && <View style={[styles.dot, { backgroundColor: theme.colors.info }]} />}
        {hasBirthdays && <View style={[styles.dot, { backgroundColor: theme.colors.danger }]} />}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cell: {
    flex: 1,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    margin: 2,
  },
  dateText: {
    fontSize: 16,
  },
  indicators: {
    flexDirection: 'row',
    marginTop: 4,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 1,
  }
});
