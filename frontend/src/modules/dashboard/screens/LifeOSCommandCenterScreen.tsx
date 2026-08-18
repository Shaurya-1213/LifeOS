import React from 'react';
import { ScrollView, View, Text, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useDashboard, useRefreshDashboard } from '../api/hooks';
import { useIntelligenceRefresh } from '../../intelligence/api/hooks';
import { useTimeline } from '../../timeline/api/hooks';
import { useWorkflowExecutions } from '../../workflows/api/hooks';
import { useDomainAffinities } from '../../personalization/api/hooks';
import { getPersonalizedWidgetOrder, WidgetIdentifier } from '@/shared/utils/DashboardPersonalizationOrder';
import { NotificationBadge } from '@/shared/components/notifications/NotificationBadge';
import { OfflineBanner } from '@/shared/components/sync/OfflineBanner';
import { SyncStatusCard } from '@/shared/components/sync/SyncStatusCard';
import { WorkspaceSwitcher } from '@/shared/components/workspace/WorkspaceSwitcher';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { Ionicons } from '@expo/vector-icons';
import { TimelineWidget } from '../components/TimelineWidget';
import { AutomationWidget } from '../components/AutomationWidget';
import { IntelligenceWidget } from '../components/IntelligenceWidget';
import { FinanceSummaryWidget } from '../components/FinanceSummaryWidget';
import { NotificationWidget } from '../components/NotificationWidget';
import { QuickActionsWidget } from '../components/QuickActionsWidget';
import { TravelSummaryWidget } from '../components/TravelSummaryWidget';
import { VehicleAttentionWidget } from '../components/VehicleAttentionWidget';
import { PersonalHealthWidget } from '../components/PersonalHealthWidget';
import { ActivitySummaryWidget } from '../components/ActivitySummaryWidget';
import { RecentlyViewedWidget } from '../components/RecentlyViewedWidget';
import { FavoritesWidget } from '../components/FavoritesWidget';
import { DailyBriefWidget } from '../components/DailyBriefWidget';
import { AttentionCenterWidget } from '../components/AttentionCenterWidget';
import { SystemHealthWidget } from '../components/SystemHealthWidget';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '@/shared/types/navigation';

export function LifeOSCommandCenterScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const { activeWorkspaceId, availableWorkspaces } = useActiveWorkspaceStore();
  const { data, isLoading, refetch } = useDashboard();
  const { data: affinities } = useDomainAffinities();
  const refreshMutation = useRefreshDashboard();
  const refreshIntelMutation = useIntelligenceRefresh();
  const { refetch: refetchTimeline } = useTimeline();
  const { refetch: refetchAutomations } = useWorkflowExecutions();

  const currentWorkspace = availableWorkspaces.find(w => w.id === activeWorkspaceId) || {
    id: 'default',
    name: 'Personal Workspace',
    type: 'Personal'
  };

  const onRefresh = async () => {
    await Promise.all([
      refreshMutation.mutateAsync(),
      refreshIntelMutation.mutateAsync(),
      refetchTimeline(),
      refetchAutomations()
    ]);
  };

  const widgetOrder = React.useMemo(() => {
    const rawAff = Array.isArray(affinities) ? (affinities as any) : ((affinities as any)?.data || []);
    return getPersonalizedWidgetOrder(rawAff);
  }, [affinities]);

  const renderWidget = (id: WidgetIdentifier) => {
    switch (id) {
      case 'notifications':
        return <NotificationWidget key="notifications" />;
      case 'sync':
        return <SyncStatusCard key="sync" />;
      case 'quickActions':
        return (
          <React.Fragment key="quickActions">
            <Text style={[styles.sectionTitle, { color: theme.colors.text, marginTop: 8 }]}>Quick Actions</Text>
            <QuickActionsWidget />
          </React.Fragment>
        );
      case 'timeline':
        return (
          <React.Fragment key="timeline">
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Today's Timeline</Text>
            <TimelineWidget />
          </React.Fragment>
        );
      case 'intelligence':
        return (
          <React.Fragment key="intelligence">
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>For You</Text>
            <IntelligenceWidget />
          </React.Fragment>
        );
      case 'finance':
        return (
          <React.Fragment key="finance">
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Finance Summary</Text>
            <FinanceSummaryWidget />
          </React.Fragment>
        );
      case 'automations':
        return (
          <React.Fragment key="automations">
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Active Automations</Text>
            <AutomationWidget />
          </React.Fragment>
        );
      case 'travel':
        return <TravelSummaryWidget key="travel" />;
      case 'vehicle':
        return <VehicleAttentionWidget key="vehicle" />;
      case 'personal':
        return <PersonalHealthWidget key="personal" />;
      default:
        return null;
    }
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
          <View style={{ flex: 1 }}>
            <View style={styles.topRow}>
              <Text style={[styles.greeting, { color: theme.colors.text }]}>Command Center</Text>
              <WorkspaceSwitcher />
            </View>
            <Text style={[styles.workspaceSubtext, { color: theme.colors.primary }]}>
              {currentWorkspace.name} · {currentWorkspace.type || 'Workspace'}
            </Text>
            <Text style={[styles.date, { color: theme.colors.text + '80' }]}>{new Date().toDateString()}</Text>
          </View>
          <TouchableOpacity 
            style={{ position: 'relative', marginLeft: 12 }}
            onPress={() => (navigation as any).navigate('NotificationCenter')}
          >
            <Ionicons name="notifications-outline" size={28} color={theme.colors.text} />
            <NotificationBadge />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <AttentionCenterWidget />
          <SystemHealthWidget />
          <DailyBriefWidget />
          <ActivitySummaryWidget />
          <RecentlyViewedWidget />
          <FavoritesWidget />
          {widgetOrder.map(id => renderWidget(id))}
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
  header: { padding: 24, paddingTop: 60, paddingBottom: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  greeting: { fontSize: 24, fontWeight: 'bold' },
  workspaceSubtext: { fontSize: 13, fontWeight: '600', marginBottom: 2 },
  date: { fontSize: 14, marginTop: 2 },
  content: { padding: 16, paddingBottom: 80 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, marginTop: 16 },
  fab: { position: 'absolute', bottom: 24, right: 24, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 30, elevation: 4 }
});
