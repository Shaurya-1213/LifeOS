import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/ThemeProvider';
import { TaskStatus } from '@/shared/constants/enums';
import { ReminderBadge } from './ReminderBadge';

interface TaskCardProps {
  title: string;
  status: TaskStatus;
  category: string;
  dueDate?: Date;
  onPress?: () => void;
  onToggleStatus?: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ title, status, category, dueDate, onPress, onToggleStatus }) => {
  const { theme } = useAppTheme();
  const isCompleted = status === TaskStatus.COMPLETED;

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]} onPress={onPress}>
      <TouchableOpacity style={styles.checkboxContainer} onPress={onToggleStatus}>
        <MaterialIcons 
          name={isCompleted ? 'check-circle' : 'radio-button-unchecked'} 
          size={24} 
          color={isCompleted ? theme.colors.success : theme.colors.text + '80'} 
        />
      </TouchableOpacity>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text, textDecorationLine: isCompleted ? 'line-through' : 'none' }]}>
          {title}
        </Text>
        <View style={styles.footer}>
          <Text style={[styles.category, { color: theme.colors.text + '90' }]}>{category}</Text>
          {dueDate && (
            <Text style={[styles.date, { color: theme.colors.primary }]}>
              {new Date(dueDate).toLocaleDateString()}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    alignItems: 'center',
  },
  checkboxContainer: {
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: 12,
  },
  date: {
    fontSize: 12,
    fontWeight: '500',
  }
});
