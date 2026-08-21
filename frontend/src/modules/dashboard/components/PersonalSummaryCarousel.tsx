import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useProductivity } from '@/modules/productivity/hooks/useProductivity';
import { useFinanceAnalytics } from '@/modules/finance/hooks/useFinance';
import { useHealthDashboard } from '@/modules/personal/api/hooks';

export function PersonalSummaryCarousel() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();

  const { useTasks, useEvents } = useProductivity();
  const { data: tasks } = useTasks();
  const { data: events } = useEvents();
  const { data: financeData } = useFinanceAnalytics();
  const { data: healthData } = useHealthDashboard();

  const pendingTasksCount = Array.isArray(tasks)
    ? tasks.filter((t: any) => t.status !== 'DONE' && t.status !== 'COMPLETED').length
    : 8;

  const eventsTodayCount = Array.isArray(events)
    ? events.length
    : 3;

  const totalExpense = financeData?.summary?.totalExpenses
    ? `₹${financeData.summary.totalExpenses.toLocaleString()}`
    : '₹12,450';

  const healthScore = healthData?.familyCount
    ? 70 + Math.min(healthData.familyCount * 4, 25)
    : 78;

  const cards = [
    {
      id: 'tasks',
      label: 'Tasks',
      value: pendingTasksCount.toString(),
      status: 'Pending',
      icon: 'checkmark-circle' as const,
      color: '#3B82F6',
      statusColor: '#60A5FA',
      borderColor: 'rgba(59, 130, 246, 0.25)',
      bgColor: 'rgba(59, 130, 246, 0.08)',
      iconBg: 'rgba(59, 130, 246, 0.2)',
      onPress: () => navigation.navigate('ProductivityStack', { screen: 'PlannerScreen' }),
    },
    {
      id: 'health',
      label: 'Health',
      value: healthScore.toString(),
      status: 'Good',
      icon: 'heart' as const,
      color: '#10B981',
      statusColor: '#34D399',
      borderColor: 'rgba(16, 185, 129, 0.25)',
      bgColor: 'rgba(16, 185, 129, 0.08)',
      iconBg: 'rgba(16, 185, 129, 0.2)',
      onPress: () => navigation.navigate('PersonalStack', { screen: 'PersonalDashboard' }),
    },
    {
      id: 'finance',
      label: 'Finance',
      value: totalExpense,
      status: 'This Month',
      icon: 'wallet' as const,
      color: '#F59E0B',
      statusColor: '#FBBF24',
      borderColor: 'rgba(245, 158, 11, 0.25)',
      bgColor: 'rgba(245, 158, 11, 0.08)',
      iconBg: 'rgba(245, 158, 11, 0.2)',
      onPress: () => navigation.navigate('FinanceDashboard'),
    },
    {
      id: 'events',
      label: 'Events',
      value: eventsTodayCount.toString(),
      status: 'Today',
      icon: 'calendar' as const,
      color: '#8B5CF6',
      statusColor: '#A78BFA',
      borderColor: 'rgba(139, 92, 246, 0.25)',
      bgColor: 'rgba(139, 92, 246, 0.08)',
      iconBg: 'rgba(139, 92, 246, 0.2)',
      onPress: () => navigation.navigate('TimelineHomeScreen'),
    },
  ];

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {cards.map((card) => (
          <TouchableOpacity
            key={card.id}
            style={[
              styles.card,
              {
                borderColor: card.borderColor,
                backgroundColor: card.bgColor,
              },
            ]}
            onPress={card.onPress}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={`${card.label}: ${card.value} ${card.status}`}
          >
            {/* Top Icon */}
            <View style={[styles.iconCircle, { backgroundColor: card.iconBg }]}>
              <Ionicons name={card.icon} size={18} color={card.color} />
            </View>

            {/* Label */}
            <Text style={styles.cardLabel}>{card.label}</Text>

            {/* Main Value */}
            <Text style={styles.cardValue} numberOfLines={1}>
              {card.value}
            </Text>

            {/* Status */}
            <Text style={[styles.cardStatus, { color: card.statusColor }]}>
              {card.status}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 24,
  },
  scrollContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  card: {
    width: 104,
    minHeight: 138,
    borderRadius: 20,
    borderWidth: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 2,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.2,
    marginVertical: 2,
  },
  cardStatus: {
    fontSize: 11,
    fontWeight: '600',
  },
});
