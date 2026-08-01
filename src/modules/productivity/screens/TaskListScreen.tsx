import React from 'react';
import { View, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useProductivity } from '../hooks/useProductivity';
import { TaskCard } from '../components/TaskCard';
import { SectionHeader } from '../components/SectionHeader';
import { TaskStatus } from '@/shared/constants/enums';

export function TaskListScreen() {
  const { theme } = useAppTheme();
  const { useTasks, updateTaskMutation } = useProductivity();
  const { data: tasks, isLoading } = useTasks();

  if (isLoading || !tasks) {
    return (
      <RootLayout scrollable>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </RootLayout>
    );
  }

  const todoTasks = tasks.filter(t => t.status !== TaskStatus.COMPLETED);
  const completedTasks = tasks.filter(t => t.status === TaskStatus.COMPLETED);

  return (
    <RootLayout scrollable>
      <ScrollView>
        <SectionHeader title="My Tasks" actionTitle="Add" />
        <View style={styles.container}>
          {todoTasks.map(task => (
            <TaskCard
              key={task._id}
              title={task.title}
              status={task.status}
              category={task.category}
              dueDate={task.dueDate ? new Date(task.dueDate) : undefined}
              onToggleStatus={() => updateTaskMutation.mutate({ 
                id: task._id, 
                data: { status: TaskStatus.COMPLETED } 
              })}
            />
          ))}
        </View>

        {completedTasks.length > 0 && (
          <>
            <SectionHeader title="Completed" />
            <View style={styles.container}>
              {completedTasks.map(task => (
                <TaskCard
                  key={task._id}
                  title={task.title}
                  status={task.status}
                  category={task.category}
                  dueDate={task.dueDate ? new Date(task.dueDate) : undefined}
                  onToggleStatus={() => updateTaskMutation.mutate({ 
                    id: task._id, 
                    data: { status: TaskStatus.TODO } 
                  })}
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
