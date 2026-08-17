import React from 'react';
import { ScrollView, View, Text, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useDashboard, useRefreshDashboard } from '../api/hooks';
import { useIntelligenceRefresh } from '../../intelligence/api/hooks';
import { useTimeline } from '../../timeline/api/hooks';
import { useWorkflowExecutions } from '../../workflows/api/hooks';
import { NotificationBadge } from '@/shared/components/notifications/NotificationBadge';
import { OfflineBanner } from '@/shared/components/sync/OfflineBanner';
import { SyncStatusCard } from '@/shared/components/sync/SyncStatusCard';
import { Ionicons } from '@expo/vector-icons';
import { TimelineWidget } from '../components/TimelineWidget';
import { AutomationWidget } from '../components/AutomationWidget';
import { IntelligenceWidget } from '../components/IntelligenceWidget';
import { FinanceSummaryWidget } from '../components/FinanceSummaryWidget';
import { NotificationWidget } from '../components/NotificationWidget';
import { QuickActionsWidget } from '../components/QuickActionsWidget';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '@/shared/types/navigation';

export function LifeOSCommandCenterScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const { data, isLoading, refetch } = useDashboard();
  const refreshMutation = useRefreshDashboard();
  const refreshIntelMutation = useIntelligenceRefresh();
  const { refetch: refetchTimeline } = useTimeline();
  const { refetch: refetchAutomations } = useWorkflowExecutions();

  const onRefresh = async () => {
    await Promise.all([
      refreshMutation.mutateAsync(),
      refreshIntelMutation.mutateAsync(),
      refetchTimeline(),
      refetchAutomations()
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView 
        refreshControl={
          <RefreshControl refreshing={refreshMutation.isPending} onRefresh={onRefresh} tintColor={theme.colors.primary} />
        }
      >
        <OfflineBanner />
        
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: theme.colors.text }]}>Command Center</Text>
            <Text style={[styles.date, { color: theme.colors.text + '80' }]}>{new Date().toDateString()}</Text>
          </View>
          <View style={{ position: 'relative' }}>
            <Ionicons name="notifications-outline" size={28} color={theme.colors.text} />
            <NotificationBadge />
          </View>
        </View>

        <View style={styles.content}>
          <NotificationWidget />
          <SyncStatusCard />
          
          <Text style={[styles.sectionTitle, { color: theme.colors.text, marginTop: 8 }]}>Quick Actions</Text>
          <QuickActionsWidget />
          
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Today's Timeline</Text>
          <TimelineWidget />
          
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>For You</Text>
          <IntelligenceWidget />
          
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Finance Summary</Text>
          <FinanceSummaryWidget />

          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Active Automations</Text>
          <AutomationWidget />
        </View>
      </ScrollView>

      <TouchableOpacity 
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('AssistantScreen')}
      >
        <Ionicons name="sparkles" size={24} color="white" />
        <Text style={{ color: 'white', fontWeight: 'bold', marginLeft: 8 }}>Ask LifeOS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 24, paddingTop: 60, paddingBottom: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontSize: 28, fontWeight: 'bold' },
  date: { fontSize: 16, marginTop: 4 },
  content: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, marginTop: 16 },
  timelineWidget: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  timelineStem: { width: 8, height: 8, borderRadius: 4 },
  automationWidget: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  fab: { position: 'absolute', bottom: 24, right: 24, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 30, elevation: 4 }
});
