import React from 'react';
import { ScrollView, View, Text, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useDashboard, useRefreshDashboard } from '../api/hooks';
import { useIntelligenceDashboard, useIntelligenceRefresh } from '../../intelligence/api/hooks';
import { DashboardWidget } from '../../../shared/components/dashboard/DashboardWidget';
import { NotificationBadge } from '@/shared/components/notifications/NotificationBadge';
import { OfflineBanner } from '@/shared/components/sync/OfflineBanner';
import { SyncStatusCard } from '@/shared/components/sync/SyncStatusCard';
import { Ionicons } from '@expo/vector-icons';

export function LifeOSCommandCenterScreen() {
  const { theme } = useAppTheme();
  const { data, isLoading, refetch } = useDashboard();
  const refreshMutation = useRefreshDashboard();
  
  const { data: intelData, isLoading: isIntelLoading } = useIntelligenceDashboard();
  const refreshIntelMutation = useIntelligenceRefresh();

  const onRefresh = async () => {
    await Promise.all([
      refreshMutation.mutateAsync(),
      refreshIntelMutation.mutateAsync()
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
            <Text style={[styles.greeting, { color: theme.colors.text }]}>Good morning, User</Text>
            <Text style={[styles.date, { color: theme.colors.text + '80' }]}>{new Date().toDateString()}</Text>
          </View>
          <View style={{ position: 'relative' }}>
            <Ionicons name="notifications-outline" size={28} color={theme.colors.text} />
            <NotificationBadge />
          </View>
        </View>

        <View style={styles.content}>
          <SyncStatusCard />
          {/* Quick Actions Placeholder */}
          
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Today's Timeline</Text>
          <View style={[styles.timelineWidget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <View style={[styles.timelineStem, { backgroundColor: theme.colors.primary }]} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>Trip to Japan Completed</Text>
              <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>Travel • 2 hours ago</Text>
            </View>
          </View>
          
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Active Automations</Text>
          <View style={[styles.automationWidget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <Ionicons name="git-merge-outline" size={20} color={theme.colors.primary} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>Trip Expense Summary</Text>
              <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>Triggered by TripCompletion</Text>
            </View>
            <Text style={{ color: 'green', fontSize: 12, fontWeight: 'bold' }}>Running</Text>
          </View>
          
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>For You</Text>
          {isIntelLoading ? (
            <Text style={{ color: theme.colors.text }}>Loading Intelligence...</Text>
          ) : (
            <View>
              {intelData?.insights?.map((insight: any) => (
                <View key={insight.id} style={[styles.automationWidget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                  <Ionicons name="bulb-outline" size={20} color={theme.colors.primary} />
                  <View style={{ marginLeft: 12, flex: 1 }}>
                    <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{insight.title}</Text>
                    <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>{insight.description}</Text>
                  </View>
                </View>
              ))}
              {intelData?.recommendations?.map((rec: any) => (
                <View key={rec.id} style={[styles.automationWidget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                  <Ionicons name="star-outline" size={20} color={theme.colors.primary} />
                  <View style={{ marginLeft: 12, flex: 1 }}>
                    <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{rec.title}</Text>
                    <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>{rec.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Priority Overview</Text>
          
          {isLoading && !data ? (
            <Text style={{ color: theme.colors.text }}>Loading Command Center...</Text>
          ) : (
            data?.widgets.map((widget: any) => (
              <DashboardWidget key={widget.id} widget={widget}>
                <Text style={{ color: theme.colors.text }}>{JSON.stringify(widget.data, null, 2)}</Text>
              </DashboardWidget>
            ))
          )}
        </View>
      </ScrollView>

      <TouchableOpacity 
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => console.log('Open Assistant Modal')}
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
