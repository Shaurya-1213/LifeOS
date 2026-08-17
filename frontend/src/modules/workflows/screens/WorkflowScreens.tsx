import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useWorkflows, useWorkflowExecutions, useExecuteWorkflow } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { HapticService } from '@/core/feedback/HapticService';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function WorkflowDashboardScreen() {
  const { theme } = useAppTheme();
  const [activeTab, setActiveTab] = useState<'workflows' | 'executions'>('executions');
  const { data: workflowsData, isLoading: isWfLoading, refetch: refetchWf, isRefetching: isWfRefetching } = useWorkflows();
  const { data: executionsData, isLoading: isExecLoading, refetch: refetchExec, isRefetching: isExecRefetching } = useWorkflowExecutions();
  const executeMutation = useExecuteWorkflow();

  const workflows = Array.isArray(workflowsData) ? workflowsData : [];
  const executions = Array.isArray(executionsData) ? executionsData : [];

  const handleRefresh = async () => {
    await Promise.all([refetchWf(), refetchExec()]);
  };

  const handleTriggerWorkflow = async (workflow: any) => {
    try {
      HapticService.selection();
      await executeMutation.mutateAsync({ id: workflow.id || workflow._id, payload: {} });
      HapticService.success();
      useToastStore.getState().showToast(`Workflow "${workflow.name}" initiated`, 'success');
      await refetchExec();
    } catch (e: any) {
      HapticService.error();
      useToastStore.getState().showToast(e?.message || 'Failed to trigger workflow', 'error');
    }
  };

  const isLoading = isWfLoading || isExecLoading;
  const isRefreshing = isWfRefetching || isExecRefetching;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Automations & Workflows</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          Background automations, event triggers, and execution history
        </Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tabBtn,
            { borderBottomColor: activeTab === 'executions' ? theme.colors.primary : 'transparent' }
          ]}
          onPress={() => setActiveTab('executions')}
        >
          <Text style={[styles.tabText, { color: activeTab === 'executions' ? theme.colors.primary : theme.colors.text + '80' }]}>
            Execution History ({executions.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tabBtn,
            { borderBottomColor: activeTab === 'workflows' ? theme.colors.primary : 'transparent' }
          ]}
          onPress={() => setActiveTab('workflows')}
        >
          <Text style={[styles.tabText, { color: activeTab === 'workflows' ? theme.colors.primary : theme.colors.text + '80' }]}>
            Configured ({workflows.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />}
      >
        {isLoading ? (
          <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 40 }} />
        ) : activeTab === 'executions' ? (
          executions.length === 0 ? (
            <View style={[styles.emptyCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Ionicons name="time-outline" size={40} color={theme.colors.text + '40'} />
              <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No Execution History</Text>
              <Text style={[styles.emptySubtitle, { color: theme.colors.text + '80' }]}>
                Workflows triggered manually or by system events will display their execution logs here.
              </Text>
            </View>
          ) : (
            executions.map((exec: any) => {
              const isSuccess = exec.status === 'Completed' || exec.status === 'Success';
              const isFailed = exec.status === 'Failed' || exec.status === 'Error';
              const isRunning = exec.status === 'Running' || exec.status === 'Pending';

              const badgeColor = isSuccess ? '#16A34A' : isFailed ? '#DC2626' : '#D97706';
              const badgeBg = isSuccess ? '#DCFCE7' : isFailed ? '#FEE2E2' : '#FEF3C7';

              return (
                <View
                  key={exec.executionId || exec._id || exec.id}
                  style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                >
                  <View style={styles.cardHeader}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                        {exec.workflowName || exec.workflowId || 'Workflow Execution'}
                      </Text>
                      <Text style={[styles.cardSubtitle, { color: theme.colors.text + '60' }]}>
                        Started: {exec.startedAt ? new Date(exec.startedAt).toLocaleString() : 'Recent'}
                      </Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: badgeBg }]}>
                      <Text style={[styles.statusText, { color: badgeColor }]}>
                        {exec.status || 'Completed'}
                      </Text>
                    </View>
                  </View>

                  {exec.trigger && (
                    <Text style={[styles.triggerText, { color: theme.colors.text + '80' }]}>
                      Trigger: {typeof exec.trigger === 'string' ? exec.trigger : exec.trigger?.type || 'Manual'}
                    </Text>
                  )}

                  {exec.error && (
                    <View style={styles.errorBox}>
                      <Ionicons name="alert-circle-outline" size={16} color="#DC2626" />
                      <Text style={styles.errorMessage}>{exec.error}</Text>
                    </View>
                  )}

                  {exec.duration && (
                    <Text style={[styles.durationText, { color: theme.colors.text + '60' }]}>
                      Duration: {exec.duration}ms
                    </Text>
                  )}
                </View>
              );
            })
          )
        ) : (
          workflows.length === 0 ? (
            <View style={[styles.emptyCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Ionicons name="git-network-outline" size={40} color={theme.colors.text + '40'} />
              <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No Configured Workflows</Text>
              <Text style={[styles.emptySubtitle, { color: theme.colors.text + '80' }]}>
                Automated workflows can be configured in LifeOS to trigger cross-engine tasks.
              </Text>
            </View>
          ) : (
            workflows.map((wf: any) => (
              <View
                key={wf._id || wf.id}
                style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
              >
                <View style={styles.cardHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{wf.name}</Text>
                    <Text style={[styles.cardSubtitle, { color: theme.colors.text + '80' }]}>
                      {wf.description || 'Automated LifeOS workflow'}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={[styles.runBtn, { backgroundColor: theme.colors.primary }]}
                    onPress={() => handleTriggerWorkflow(wf)}
                    disabled={executeMutation.isPending}
                  >
                    <Ionicons name="play" size={14} color="#FFFFFF" />
                    <Text style={styles.runBtnText}>Run Now</Text>
                  </TouchableOpacity>
                </View>

                {wf.trigger && (
                  <View style={styles.wfMetaRow}>
                    <Ionicons name="flash-outline" size={14} color={theme.colors.primary} />
                    <Text style={[styles.wfMetaText, { color: theme.colors.text + '70' }]}>
                      Trigger: {wf.trigger.event || wf.trigger.type || 'Event-based'}
                    </Text>
                  </View>
                )}
              </View>
            ))
          )
        )}
      </ScrollView>
    </View>
  );
}

export function WorkflowExecutionsScreen() {
  return <WorkflowDashboardScreen />;
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  header: { paddingHorizontal: 16, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold' },
  subtitle: { fontSize: 13, marginTop: 4 },
  tabContainer: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: 'rgba(150, 150, 150, 0.2)', marginBottom: 8 },
  tabBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 2 },
  tabText: { fontSize: 14, fontWeight: '600' },
  content: { padding: 16, paddingBottom: 40 },
  card: { padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 16, fontWeight: 'bold' },
  cardSubtitle: { fontSize: 12, marginTop: 2 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 11, fontWeight: 'bold' },
  triggerText: { fontSize: 12, marginTop: 8 },
  durationText: { fontSize: 11, marginTop: 4 },
  errorBox: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#FEE2E2', padding: 8, borderRadius: 8, marginTop: 8 },
  errorMessage: { color: '#DC2626', fontSize: 12, flex: 1 },
  emptyCard: { padding: 32, borderRadius: 16, borderWidth: 1, alignItems: 'center', marginTop: 20 },
  emptyTitle: { fontSize: 17, fontWeight: 'bold', marginTop: 12 },
  emptySubtitle: { fontSize: 13, textAlign: 'center', marginTop: 4, lineHeight: 18 },
  runBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  runBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  wfMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  wfMetaText: { fontSize: 12 },
});
