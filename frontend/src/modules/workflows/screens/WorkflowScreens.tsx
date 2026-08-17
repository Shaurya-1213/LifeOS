import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, ActivityIndicator, Alert } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useWorkflows, useWorkflowExecutions, useExecuteWorkflow } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';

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
      await executeMutation.mutateAsync({ id: workflow.id || workflow._id, payload: {} });
      Alert.alert('Automation Triggered', `Workflow "${workflow.name}" has been initiated.`);
      await refetchExec();
    } catch (e: any) {
      Alert.alert('Execution Error', e?.message || 'Failed to trigger workflow');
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
            Configured Workflows ({workflows.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} tintColor={theme.colors.primary} />
        }
      >
        {isLoading && (
          <View style={styles.centerBox}>
            <ActivityIndicator size="small" color={theme.colors.primary} />
            <Text style={{ color: theme.colors.text + '80', marginTop: 8 }}>Loading automations...</Text>
          </View>
        )}

        {activeTab === 'executions' && !isLoading && (
          <View>
            {executions.length === 0 ? (
              <View style={[styles.emptyCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <Ionicons name="git-network-outline" size={40} color={theme.colors.text + '40'} />
                <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No Recent Executions</Text>
                <Text style={[styles.emptySubtitle, { color: theme.colors.text + '80' }]}>
                  When triggered by events or schedules, automation runs will be logged here.
                </Text>
              </View>
            ) : (
              executions.map((exec: any) => {
                const isSuccess = exec.status === 'Completed' || exec.status === 'Success';
                const isFailed = exec.status === 'Failed' || exec.status === 'Error';
                const isAwaiting = exec.status === 'Awaiting Confirmation' || exec.status === 'Paused';
                const statusColor = isSuccess ? '#10B981' : (isFailed ? theme.colors.danger : (isAwaiting ? '#F59E0B' : theme.colors.primary));

                return (
                  <View
                    key={exec.id || exec._id}
                    style={[styles.itemCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                  >
                    <View style={styles.cardHeader}>
                      <View style={[styles.iconCircle, { backgroundColor: statusColor + '15' }]}>
                        <Ionicons name="git-merge-outline" size={20} color={statusColor} />
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={[styles.cardTitle, { color: theme.colors.text }]} numberOfLines={1}>
                          {exec.workflowName || exec.workflowId || 'Workflow Execution'}
                        </Text>
                        <Text style={[styles.cardMeta, { color: theme.colors.text + '80' }]}>
                          Trigger: {exec.trigger || 'Manual / Webhook'}
                        </Text>
                      </View>
                      <View style={[styles.badge, { backgroundColor: statusColor + '20' }]}>
                        <Text style={{ color: statusColor, fontSize: 11, fontWeight: '700' }}>
                          {exec.status || 'Success'}
                        </Text>
                      </View>
                    </View>

                    {exec.error ? (
                      <View style={[styles.errorBox, { backgroundColor: theme.colors.danger + '10' }]}>
                        <Ionicons name="warning-outline" size={14} color={theme.colors.danger} />
                        <Text style={{ color: theme.colors.danger, fontSize: 12, marginLeft: 6 }}>
                          {exec.error}
                        </Text>
                      </View>
                    ) : null}

                    <View style={styles.cardFooter}>
                      <Text style={{ color: theme.colors.text + '60', fontSize: 11 }}>
                        Started {new Date(exec.startTime || Date.now()).toLocaleString()}
                      </Text>
                      {exec.duration ? (
                        <Text style={{ color: theme.colors.text + '60', fontSize: 11 }}>
                          Duration: {exec.duration}ms
                        </Text>
                      ) : null}
                    </View>
                  </View>
                );
              })
            )}
          </View>
        )}

        {activeTab === 'workflows' && !isLoading && (
          <View>
            {workflows.length === 0 ? (
              <View style={[styles.emptyCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <Ionicons name="cog-outline" size={40} color={theme.colors.text + '40'} />
                <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No Workflows Defined</Text>
                <Text style={[styles.emptySubtitle, { color: theme.colors.text + '80' }]}>
                  Configure automated workflows for trip reminders, expense alerts, and sync triggers.
                </Text>
              </View>
            ) : (
              workflows.map((wf: any) => (
                <View
                  key={wf.id || wf._id}
                  style={[styles.itemCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                >
                  <View style={styles.cardHeader}>
                    <View style={[styles.iconCircle, { backgroundColor: theme.colors.primary + '15' }]}>
                      <Ionicons name="flash-outline" size={20} color={theme.colors.primary} />
                    </View>
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{wf.name || 'Workflow'}</Text>
                      <Text style={[styles.cardMeta, { color: theme.colors.text + '80' }]}>
                        {wf.description || 'Automated trigger rule'}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.actionRow}>
                    <TouchableOpacity
                      style={[styles.runBtn, { backgroundColor: theme.colors.primary }]}
                      onPress={() => handleTriggerWorkflow(wf)}
                      disabled={executeMutation.isPending}
                    >
                      <Ionicons name="play" size={14} color="#FFFFFF" />
                      <Text style={styles.runBtnText}>Run Now</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

export function WorkflowBuilderScreen() {
  const { theme } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center', padding: 24 }]}>
      <Ionicons name="construct-outline" size={48} color={theme.colors.primary} />
      <Text style={[styles.title, { color: theme.colors.text, marginTop: 16 }]}>Workflow Builder</Text>
      <Text style={{ color: theme.colors.text + '80', textAlign: 'center', marginTop: 8 }}>
        Visual node-based automation editor is available in the web console and advanced workflows engine.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 56, paddingBottom: 12 },
  title: { fontSize: 26, fontWeight: 'bold' },
  subtitle: { fontSize: 13, marginTop: 4 },
  tabContainer: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.06)', paddingHorizontal: 20 },
  tabBtn: { paddingVertical: 12, marginRight: 20, borderBottomWidth: 2 },
  tabText: { fontSize: 14, fontWeight: '600' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  centerBox: { padding: 40, alignItems: 'center' },
  emptyCard: { padding: 32, borderRadius: 16, borderWidth: 1, alignItems: 'center', marginVertical: 20 },
  emptyTitle: { fontSize: 17, fontWeight: 'bold', marginTop: 12 },
  emptySubtitle: { fontSize: 13, textAlign: 'center', marginTop: 6, lineHeight: 18 },
  itemCard: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 14 },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: { width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center' },
  cardTitle: { fontSize: 15, fontWeight: '600' },
  cardMeta: { fontSize: 12, marginTop: 2 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  errorBox: { flexDirection: 'row', alignItems: 'center', padding: 8, borderRadius: 8, marginTop: 10 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.05)' },
  actionRow: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.05)' },
  runBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, gap: 6 },
  runBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' }
});
