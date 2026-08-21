import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function QuickAccessSection() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();

  const quickAccessItems = [
    {
      id: 'tasks',
      label: 'Tasks',
      icon: 'list-outline' as const,
      color: '#3B82F6',
      onPress: () => navigation.navigate('ProductivityStack', { screen: 'PlannerScreen' }),
    },
    {
      id: 'finance',
      label: 'Finance',
      icon: 'pie-chart-outline' as const,
      color: '#10B981',
      onPress: () => navigation.navigate('FinanceDashboard'),
    },
    {
      id: 'health',
      label: 'Health',
      icon: 'heart-outline' as const,
      color: '#8B5CF6',
      onPress: () => navigation.navigate('PersonalStack', { screen: 'PersonalDashboard' }),
    },
    {
      id: 'memories',
      label: 'Memories',
      icon: 'archive-outline' as const,
      color: '#F59E0B',
      onPress: () => navigation.navigate('MemoriesStack', { screen: 'MemoryDashboard' }),
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Quick Access</Text>

      <View style={styles.grid}>
        {quickAccessItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.actionTile}
            onPress={item.onPress}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={item.label}
          >
            <Ionicons name={item.icon} size={24} color={item.color} />
            <Text style={styles.actionLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.2,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  actionTile: {
    flex: 1,
    height: 72,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.07)',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    minWidth: 44,
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
    letterSpacing: 0.2,
  },
});
