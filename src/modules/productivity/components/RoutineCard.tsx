import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/ThemeProvider';

interface RoutineCardProps {
  title: string;
  startTime: string;
  endTime: string;
  isCompleted: boolean;
  icon: string;
  color: string;
  onPress?: () => void;
  onToggle?: () => void;
}

export const RoutineCard: React.FC<RoutineCardProps> = ({ title, startTime, endTime, isCompleted, icon, color, onPress, onToggle }) => {
  const { theme } = useAppTheme();

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]} onPress={onPress}>
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        {/* @ts-ignore */}
        <MaterialIcons name={icon} size={24} color={color} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text, textDecorationLine: isCompleted ? 'line-through' : 'none' }]}>
          {title}
        </Text>
        <Text style={[styles.time, { color: theme.colors.text + '90' }]}>
          {startTime} - {endTime}
        </Text>
      </View>
      <TouchableOpacity style={styles.checkboxContainer} onPress={onToggle}>
        <MaterialIcons 
          name={isCompleted ? 'check-circle' : 'radio-button-unchecked'} 
          size={28} 
          color={isCompleted ? theme.colors.success : theme.colors.text + '50'} 
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  time: {
    fontSize: 14,
  },
  checkboxContainer: {
    marginLeft: 12,
  }
});
