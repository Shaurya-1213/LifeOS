import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useProductivity } from '../hooks/useProductivity';
import { Timeline } from '../components/Timeline';
import { SectionHeader } from '../components/SectionHeader';

export function RoutineScreen() {
  const { theme } = useAppTheme();
  const { useRoutines, updateRoutineMutation } = useProductivity();
  const { data: routines, isLoading } = useRoutines();

  if (isLoading || !routines) {
    return (
      <RootLayout scrollable>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </RootLayout>
    );
  }

  return (
    <RootLayout scrollable>
      <SectionHeader title="Daily Routine" actionTitle="Edit" />
      <Timeline
        routines={routines}
        onToggleRoutine={(id) => {
          const routine = routines.find(r => r._id === id);
          if (routine) {
            updateRoutineMutation.mutate({ id, data: { isCompleted: !routine.isCompleted } });
          }
        }}
      />
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 400
  }
});
