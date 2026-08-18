import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useWorkflows, useWorkflowExecutions, useExecuteWorkflow, useToggleWorkflow } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { HapticService } from '@/core/feedback/HapticService';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

type WorkflowTab = 'active' | 'scheduled' | 'events' | 'history' | 'attention';

export function WorkflowDashboardScreen({ navigation }: { navigation?: any }) {
  const { theme } = useAppTheme();
  const [activeTab, setActiveTab] = useState<WorkflowTab>('active');
  const { data: workflowsData, isLoading: isWfLoading, refetch: refetchWf, isRefetching: isWfRefetching } = useWorkflows();
  const { data: executionsData, isLoading: isExecLoading, refetch: refetchExec, isRefetching: isExecRefetching } = useWorkflowExecutions();
  
  const executeMutation = useExecuteWorkflow();
  const toggleMutation = useToggleWorkflow();

  const workflows: any[] = Array.isArray(workflowsData) ? workflowsData : [];
  const executions: any[] = Array.isArray(executionsData) ? executionsData : [];

  const handleRefresh = async () => {
    await Promise.all([refetchWf(), refetchExec()]);
  };

  const handleTriggerWorkflow = async (workflow: any) => {
    try {
      HapticService.selection();
      await executeMutation.mutateAsync({ id: workflow.id || workflow._id, payload: {} });
      HapticService.success();
      useToastStore.getState().showToast(`Workflow "${workflow.name}" triggered`, 'success');
      await refetchExec();
    } catch (e: any) {
      HapticService.error();
      useToastStore.getState().showToast(e?.message || 'Failed to trigger workflow', 'error');
    }
  };

  const handleToggle = async (workflow: any) => {
    try {
      HapticService.selection();
      await toggleMutation.mutateAsync(workflow.id || workflow._id);
      HapticService.success();
      useToastStore.getState().showToast(`Workflow "${workflow.name}" ${workflow.isActive ? 'paused' : 'activated'}`, 'info');
      await refetchWf();
    } catch (e: any) {
      HapticService.error();
      useToastStore.getState().showToast(e?.message || 'Failed to toggle workflow', 'error');
    }
  };

  // Filtered collections
  const activeWorkflows = workflows.filter(w => w.isActive);
  const scheduledWorkflows = workflows.filter(w => w.trigger?.type === 'SCHEDULED');
  const eventWorkflows = workflows.filter(w => w.trigger?.type === 'EVENT' || w.trigger?.type === 'INTELLIGENCE');
  const attentionExecutions = executions.filter(e => e.status === 'WAITING_CONFIRMATION' || e.status === 'FAILED');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
      case 'Success':
        return '#10B981';
      case 'WAITING_CONFIRMATION':
        return '#F59E0B';
      case 'FAILED':
      case 'Error':
        return theme.colors.danger;
      case 'RUNNING':
        return theme.colors.primary;
      case 'SKIPPED':
        return '#6B7280';
      default:
        return theme.colors.text + '80';
    }
  };

  const isLoading = isWfLoading || isExecLoading;
  const isRefreshing = isWfRefetching || isExecRefetching;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Automation Center 2.0</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          Event triggers, multi-step orchestrations, schedules & execution traces
        </Text>
      </View>

      {/* Tab Navigation */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScroll}>
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'active' && { borderBottomColor: theme.colors.primary }]}
            onPress={() => setActiveTab('active')}
          >
            <Text style={[styles.tabText, { color: activeTab === 'active' ? theme.colors.primary : theme.colors.text + '80' }]}>
              Active ({activeWorkflows.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'scheduled' && { borderBottomColor: theme.colors.primary }]}
            onPress={() => setActiveTab('scheduled')}
          >
            <Text style={[styles.tabText, { color: activeTab === 'scheduled' ? theme.colors.primary : theme.colors.text + '80' }]}>
              Scheduled ({scheduledWorkflows.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'events' && { borderBottomColor: theme.colors.primary }]}
            onPress={() => setActiveTab('events')}
          >
            <Text style={[styles.tabText, { color: activeTab === 'events' ? theme.colors.primary : theme.colors.text + '80' }]}>
              Event-Driven ({eventWorkflows.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'history' && { borderBottomColor: theme.colors.primary }]}
            onPress={() => setActiveTab('history')}
          >
            <Text style={[styles.tabText, { color: activeTab === 'history' ? theme.colors.primary : theme.colors.text + '80' }]}>
              History ({executions.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'attention' && { borderBottomColor: theme.colors.danger }]}
            onPress={() => setActiveTab('attention')}
          >
            <Text style={[styles.tabText, { color: activeTab === 'attention' ? theme.colors.danger : theme.colors.text + '80' }]}>
              Needs Attention ({attentionExecutions.length})
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Content */}
      <ScrollView
        style={styles.contentScroll}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} tintColor={theme.colors.primary} />}
      >
        {isLoading && !isRefreshing ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
          </View>
        ) : (
          <>
            {/* ACTIVE / SCHEDULED / EVENTS TABS */}
            {(activeTab === 'active' || activeTab === 'scheduled' || activeTab === 'events') && (
              <View>
                {(() => {
                  const list = activeTab === 'active' ? activeWorkflows : (activeTab === 'scheduled' ? scheduledWorkflows : eventWorkflows);
                  if (list.length === 0) {
                    return (
                      <View style={[styles.emptyBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                        <Ionicons name="git-network-outline" size={32} color={theme.colors.text + '40'} />
                        <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No {activeTab} automations found</Text>
                      </View>
                    );
                  }
                  return list.map((w: any) => (
                    <View key={w._id || w.id} style={[styles.wfCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                      <View style={styles.rowBetween}>
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.wfName, { color: theme.colors.text }]}>{w.name}</Text>
                          <Text style={[styles.wfDesc, { color: theme.colors.text + '80' }]}>{w.description || 'No description'}</Text>
                        </View>
                        <View style={[styles.triggerBadge, { backgroundColor: theme.colors.primary + '20' }]}>
                          <Text style={[styles.triggerBadgeText, { color: theme.colors.primary }]}>
                            {w.trigger?.type || 'MANUAL'}
                          </Text>
                        </View>
                      </View>

                      {w.trigger?.eventName && (
                        <View style={styles.eventRow}>
                          <Ionicons name="flash-outline" size={14} color="#F59E0B" />
                          <Text style={[styles.eventText, { color: '#F59E0B' }]}>{w.trigger.eventName}</Text>
                        </View>
                      )}

                      <View style={styles.actionCountRow}>
                        <Ionicons name="layers-outline" size={14} color={theme.colors.text + '60'} />
                        <Text style={[styles.actionCountText, { color: theme.colors.text + '80' }]}>
                          {w.actions?.length || 0} Action Steps
                        </Text>
                      </View>

                      <View style={styles.cardBtnRow}>
                        <TouchableOpacity style={[styles.cardBtn, { borderColor: theme.colors.border }]} onPress={() => handleToggle(w)}>
                          <Ionicons name={w.isActive ? 'pause-outline' : 'play-outline'} size={16} color={theme.colors.text} />
                          <Text style={[styles.cardBtnText, { color: theme.colors.text }]}>{w.isActive ? 'Pause' : 'Resume'}</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.cardBtn, { backgroundColor: theme.colors.primary }]} onPress={() => handleTriggerWorkflow(w)}>
                          <Ionicons name="play" size={16} color="#FFFFFF" />
                          <Text style={[styles.cardBtnText, { color: '#FFFFFF' }]}>Run Now</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ));
                })()}
              </View>
            )}

            {/* HISTORY / ATTENTION TABS */}
            {(activeTab === 'history' || activeTab === 'attention') && (
              <View>
                {(() => {
                  const list = activeTab === 'history' ? executions : attentionExecutions;
                  if (list.length === 0) {
                    return (
                      <View style={[styles.emptyBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                        <Ionicons name="checkmark-circle-outline" size={32} color="#10B981" />
                        <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
                          {activeTab === 'attention' ? 'All clear! No automations require attention.' : 'No executions recorded.'}
                        </Text>
                      </View>
                    );
                  }
                  return list.map((exec: any) => {
                    const statusColor = getStatusColor(exec.status);
                    return (
                      <TouchableOpacity
                        key={exec._id || exec.executionId}
                        style={[styles.execCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                        onPress={() => navigation?.navigate('WorkflowExecutionDetails', { id: exec.executionId || exec._id })}
                      >
                        <View style={styles.rowBetween}>
                          <View style={{ flex: 1 }}>
                            <Text style={[styles.execName, { color: theme.colors.text }]}>
                              {exec.workflowName || 'Workflow Execution'}
                            </Text>
                            <Text style={[styles.execSub, { color: theme.colors.text + '80' }]}>
                              {exec.triggerType || 'Manual'} • {new Date(exec.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </Text>
                          </View>
                          <View style={[styles.badge, { backgroundColor: statusColor + '20' }]}>
                            <Text style={[styles.badgeText, { color: statusColor }]}>{exec.status}</Text>
                          </View>
                        </View>

                        {exec.lastError && (
                          <View style={[styles.execErrorBox, { backgroundColor: theme.colors.danger + '10' }]}>
                            <Text style={[styles.execErrorText, { color: theme.colors.danger }]}>{exec.lastError}</Text>
                          </View>
                        )}
                      </TouchableOpacity>
                    );
                  });
                })()}
              </View>
            )}
          </>
        )}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16, paddingBottom: 10 },
  title: { fontSize: 22, fontWeight: '700' },
  subtitle: { fontSize: 13, marginTop: 4 },
  tabScroll: { borderBottomWidth: 1, borderBottomColor: 'rgba(150, 150, 150, 0.1)', maxHeight: 48 },
  tabRow: { flexDirection: 'row', paddingHorizontal: 16 },
  tabBtn: { paddingVertical: 12, paddingHorizontal: 14, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabText: { fontSize: 13, fontWeight: '600' },
  contentScroll: { flex: 1, padding: 16 },
  centerBox: { padding: 40, alignItems: 'center' },
  emptyBox: { padding: 32, borderRadius: 12, borderWidth: 1, alignItems: 'center', marginTop: 20 },
  emptyTitle: { fontSize: 14, fontWeight: '600', marginTop: 10 },
  wfCard: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  wfName: { fontSize: 16, fontWeight: '700' },
  wfDesc: { fontSize: 12, marginTop: 3 },
  triggerBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  triggerBadgeText: { fontSize: 11, fontWeight: '700' },
  eventRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  eventText: { fontSize: 12, fontWeight: '600', marginLeft: 4 },
  actionCountRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  actionCountText: { fontSize: 12, marginLeft: 6 },
  cardBtnRow: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12, gap: 8 },
  cardBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, borderWidth: 1 },
  cardBtnText: { fontSize: 12, fontWeight: '600', marginLeft: 4 },
  execCard: { padding: 14, borderRadius: 10, borderWidth: 1, marginBottom: 10 },
  execName: { fontSize: 14, fontWeight: '600' },
  execSub: { fontSize: 11, marginTop: 2 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  execErrorBox: { marginTop: 8, padding: 6, borderRadius: 6 },
  execErrorText: { fontSize: 11 }
});
