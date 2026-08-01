import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { RoutineCard } from './RoutineCard';
import { IRoutine } from '../types/productivity';

interface TimelineProps {
  routines: IRoutine[];
  onToggleRoutine?: (id: string) => void;
}

export const Timeline: React.FC<TimelineProps> = ({ routines, onToggleRoutine }) => {
  const { theme } = useAppTheme();

  return (
    <ScrollView style={styles.container}>
      {routines.map((routine, index) => (
        <View key={routine._id} style={styles.row}>
          <View style={styles.timelineLine}>
            <View style={[styles.dot, { backgroundColor: theme.colors.primary }]} />
            {index < routines.length - 1 && (
              <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
            )}
          </View>
          <View style={styles.cardContainer}>
            <RoutineCard
              title={routine.title}
              startTime={routine.startTime}
              endTime={routine.endTime}
              isCompleted={routine.isCompleted}
              icon={routine.icon}
              color={theme.colors[routine.color as keyof typeof theme.colors] || theme.colors.primary}
              onToggle={() => onToggleRoutine?.(routine._id)}
            />
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  row: {
    flexDirection: 'row',
  },
  timelineLine: {
    width: 24,
    alignItems: 'center',
    marginRight: 16,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 32,
  },
  line: {
    width: 2,
    flex: 1,
    marginTop: 8,
    marginBottom: -24, // overlap to next dot
  },
  cardContainer: {
    flex: 1,
  }
});
