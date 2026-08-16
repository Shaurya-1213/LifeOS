import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useProductivity } from '../hooks/useProductivity';
import { SectionHeader } from '../components/SectionHeader';
import { ProgressRing } from '../components/ProgressRing';
import { TaskCard } from '../components/TaskCard';
import { RoutineCard } from '../components/RoutineCard';
import { EventCard } from '../components/EventCard';
import { BirthdayCard } from '../components/BirthdayCard';
import { TaskStatus } from '@/shared/constants/enums';
import { IRoutine, ITask, IEvent, IBirthday } from '../types/productivity';

export function ProductivityDashboardScreen() {
  const { theme } = useAppTheme();
  const { useAnalytics, updateTaskMutation, updateRoutineMutation } = useProductivity();
  const { data: analytics, isLoading } = useAnalytics();

  if (isLoading || !analytics) {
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
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.colors.text }]}>Today's Overview</Text>
          <Text style={[styles.date, { color: theme.colors.text + '80' }]}>
            {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
          </Text>
        </View>
        <ProgressRing progress={analytics.completionPercentage} size={64} strokeWidth={6} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {analytics.todaysRoutine.length > 0 && (
          <>
            <SectionHeader title="Today's Routine" />
            <View style={styles.sectionContainer}>
              {analytics.todaysRoutine.map((routine: IRoutine) => (
                <RoutineCard
                  key={routine._id}
                  title={routine.title}
                  startTime={routine.startTime}
                  endTime={routine.endTime}
                  isCompleted={routine.isCompleted}
                  icon={routine.icon}
                  color={theme.colors[routine.color as keyof typeof theme.colors] || theme.colors.primary}
                  onToggle={() => updateRoutineMutation.mutate({ id: routine._id, data: { isCompleted: !routine.isCompleted } })}
                />
              ))}
            </View>
          </>
        )}

        {analytics.todaysTasks.length > 0 && (
          <>
            <SectionHeader title="Today's Tasks" actionTitle="See All" />
            <View style={styles.sectionContainer}>
              {analytics.todaysTasks.map((task: ITask) => (
                <TaskCard
                  key={task._id}
                  title={task.title}
                  status={task.status}
                  category={task.category}
                  dueDate={task.dueDate ? new Date(task.dueDate) : undefined}
                  onToggleStatus={() => updateTaskMutation.mutate({ 
                    id: task._id, 
                    data: { status: task.status === TaskStatus.COMPLETED ? TaskStatus.TODO : TaskStatus.COMPLETED } 
                  })}
                />
              ))}
            </View>
          </>
        )}

        {analytics.upcomingEvents.length > 0 && (
          <>
            <SectionHeader title="Upcoming Events" actionTitle="See All" />
            <View style={styles.sectionContainer}>
              {analytics.upcomingEvents.map((event: IEvent) => (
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
          </>
        )}

        {analytics.upcomingBirthdays.length > 0 && (
          <>
            <SectionHeader title="Upcoming Birthdays" actionTitle="See All" />
            <View style={styles.sectionContainer}>
              {analytics.upcomingBirthdays.map((birthday: IBirthday) => (
                <BirthdayCard
                  key={birthday._id}
                  name={birthday.name}
                  relationship={birthday.relationship}
                  dateOfBirth={new Date(birthday.dateOfBirth)}
                  photo={birthday.photo}
                  favorite={birthday.favorite}
                />
              ))}
            </View>
          </>
        )}
        
        <View style={{ height: 40 }} />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 24,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
  },
  sectionContainer: {
    paddingHorizontal: 16,
  }
});
