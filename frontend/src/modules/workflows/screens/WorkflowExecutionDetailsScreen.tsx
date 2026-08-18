import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useWorkflowExecution, useApproveExecution, useRejectExecution, useRetryExecution } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { HapticService } from '@/core/feedback/HapticService';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function WorkflowExecutionDetailsScreen({ route, navigation }: { route: any; navigation: any }) {
  const { theme } = useAppTheme();
  const executionId = route?.params?.id;
  const { data: execution, isLoading, refetch, isRefetching } = useWorkflowExecution(executionId);

  const approveMutation = useApproveExecution();
  const rejectMutation = useRejectExecution();
  const retryMutation = useRetryExecution();

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!execution) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <Ionicons name="alert-circle-outline" size={48} color={theme.colors.danger} />
        <Text style={[styles.emptyText, { color: theme.colors.text }]}>Execution details not found</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={{ color: theme.colors.primary }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isWaitingConfirmation = execution.status === 'WAITING_CONFIRMATION';
  const isFailed = execution.status === 'FAILED';
  const isCompleted = execution.status === 'COMPLETED';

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
      case 'Skipped':
        return '#6B7280';
      default:
        return theme.colors.text + '80';
    }
  };

  const handleApprove = async () => {
    try {
      HapticService.selection();
      await approveMutation.mutateAsync(execution.executionId || execution._id);
      HapticService.success();
      useToastStore.getState().showToast('Execution approved and resumed', 'success');
      refetch();
    } catch (e: any) {
      HapticService.error();
      useToastStore.getState().showToast(e?.message || 'Approval failed', 'error');
    }
  };

  const handleReject = async () => {
    try {
      HapticService.selection();
      await rejectMutation.mutateAsync({ id: execution.executionId || execution._id, reason: 'Rejected by user' });
      HapticService.success();
      useToastStore.getState().showToast('Execution cancelled', 'info');
      refetch();
    } catch (e: any) {
      HapticService.error();
      useToastStore.getState().showToast(e?.message || 'Rejection failed', 'error');
    }
  };

  const handleRetry = async () => {
    try {
      HapticService.selection();
      await retryMutation.mutateAsync(execution.executionId || execution._id);
      HapticService.success();
      useToastStore.getState().showToast('Retrying workflow execution', 'success');
      refetch();
    } catch (e: any) {
      HapticService.error();
      useToastStore.getState().showToast(e?.message || 'Retry failed', 'error');
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.headerCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.rowBetween}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {execution.workflowName || 'Workflow Execution'}
          </Text>
          <View style={[styles.badge, { backgroundColor: getStatusColor(execution.status) + '20' }]}>
            <Text style={[styles.badgeText, { color: getStatusColor(execution.status) }]}>
              {execution.status}
            </Text>
          </View>
        </View>

        <View style={styles.metaGrid}>
          <View style={styles.metaItem}>
            <Text style={[styles.metaLabel, { color: theme.colors.text + '80' }]}>Trigger</Text>
            <Text style={[styles.metaVal, { color: theme.colors.text }]}>{execution.triggerType || 'Manual'}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={[styles.metaLabel, { color: theme.colors.text + '80' }]}>Started</Text>
            <Text style={[styles.metaVal, { color: theme.colors.text }]}>
              {new Date(execution.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={[styles.metaLabel, { color: theme.colors.text + '80' }]}>Duration</Text>
            <Text style={[styles.metaVal, { color: theme.colors.text }]}>
              {Math.round(execution.metrics?.executionTimeMs || 0)}ms
            </Text>
          </View>
        </View>
      </View>

      {/* Confirmation Banner */}
      {isWaitingConfirmation && (
        <View style={[styles.confirmationCard, { backgroundColor: '#FEF3C7', borderColor: '#F59E0B' }]}>
          <View style={styles.row}>
            <Ionicons name="shield-checkmark" size={24} color="#D97706" />
            <Text style={styles.confirmationTitle}>Human Approval Required</Text>
          </View>
          <Text style={styles.confirmationDesc}>
            {execution.confirmationPayload?.description || 'A sensitive action requires your explicit confirmation before proceeding.'}
          </Text>
          <View style={styles.confirmActionRow}>
            <TouchableOpacity style={[styles.btn, styles.rejectBtn]} onPress={handleReject}>
              <Ionicons name="close-circle-outline" size={18} color="#EF4444" />
              <Text style={styles.rejectBtnText}>Reject</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.approveBtn]} onPress={handleApprove}>
              <Ionicons name="checkmark-circle-outline" size={18} color="#FFFFFF" />
              <Text style={styles.approveBtnText}>Approve & Run</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Failure & Retry Card */}
      {isFailed && (
        <View style={[styles.failureCard, { backgroundColor: theme.colors.danger + '15', borderColor: theme.colors.danger }]}>
          <View style={styles.row}>
            <Ionicons name="alert-circle" size={22} color={theme.colors.danger} />
            <Text style={[styles.failureTitle, { color: theme.colors.danger }]}>Execution Failed</Text>
          </View>
          <Text style={[styles.failureError, { color: theme.colors.text }]}>
            {execution.lastError || 'An unexpected error occurred during execution.'}
          </Text>
          <TouchableOpacity style={[styles.retryBtn, { backgroundColor: theme.colors.primary }]} onPress={handleRetry}>
            <Ionicons name="refresh" size={18} color="#FFFFFF" />
            <Text style={styles.retryBtnText}>Retry Execution</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Step Execution Timeline */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Execution Step Logs</Text>
      </View>

      {(!execution.stepLogs || execution.stepLogs.length === 0) ? (
        <View style={[styles.emptySteps, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={{ color: theme.colors.text + '80' }}>No detailed step logs recorded.</Text>
        </View>
      ) : (
        execution.stepLogs.map((step: any, idx: number) => {
          const stepStatusColor = getStatusColor(step.status);
          return (
            <View
              key={idx}
              style={[
                styles.stepCard,
                { backgroundColor: theme.colors.card, borderColor: theme.colors.border }
              ]}
            >
              <View style={styles.rowBetween}>
                <View style={styles.row}>
                  <View style={[styles.stepCircle, { backgroundColor: stepStatusColor + '20' }]}>
                    <Text style={[styles.stepNum, { color: stepStatusColor }]}>{step.stepIndex + 1}</Text>
                  </View>
                  <View style={{ marginLeft: 10 }}>
                    <Text style={[styles.stepName, { color: theme.colors.text }]}>
                      {step.domain} • {step.actionId}
                    </Text>
                    <Text style={[styles.stepTime, { color: theme.colors.text + '80' }]}>
                      {Math.round(step.durationMs || 0)}ms
                    </Text>
                  </View>
                </View>
                <View style={[styles.stepBadge, { backgroundColor: stepStatusColor + '20' }]}>
                  <Text style={[styles.stepBadgeText, { color: stepStatusColor }]}>{step.status}</Text>
                </View>
              </View>

              {step.error && (
                <View style={[styles.stepErrorBox, { backgroundColor: theme.colors.danger + '10' }]}>
                  <Text style={[styles.stepErrorText, { color: theme.colors.danger }]}>{step.error}</Text>
                </View>
              )}

              {step.result && (
                <View style={[styles.stepResultBox, { backgroundColor: theme.colors.background }]}>
                  <Text style={[styles.stepResultText, { color: theme.colors.text + '90' }]}>
                    {JSON.stringify(step.result, null, 2)}
                  </Text>
                </View>
              )}
            </View>
          );
        })
      )}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, marginTop: 12, fontWeight: '600' },
  backBtn: { marginTop: 16, padding: 8 },
  headerCard: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '700', flex: 1 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  metaGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  metaItem: { flex: 1 },
  metaLabel: { fontSize: 11, fontWeight: '500' },
  metaVal: { fontSize: 13, fontWeight: '600', marginTop: 2 },
  confirmationCard: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  confirmationTitle: { fontSize: 15, fontWeight: '700', color: '#B45309', marginLeft: 8 },
  confirmationDesc: { fontSize: 13, color: '#92400E', marginTop: 8, lineHeight: 18 },
  confirmActionRow: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 14, gap: 10 },
  btn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  rejectBtn: { backgroundColor: '#FEE2E2', borderWidth: 1, borderColor: '#FCA5A5' },
  rejectBtnText: { color: '#EF4444', fontWeight: '600', marginLeft: 6, fontSize: 13 },
  approveBtn: { backgroundColor: '#10B981' },
  approveBtnText: { color: '#FFFFFF', fontWeight: '600', marginLeft: 6, fontSize: 13 },
  failureCard: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  failureTitle: { fontSize: 15, fontWeight: '700', marginLeft: 8 },
  failureError: { fontSize: 13, marginTop: 8, lineHeight: 18 },
  retryBtn: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, marginTop: 12 },
  retryBtnText: { color: '#FFFFFF', fontWeight: '600', marginLeft: 6, fontSize: 13 },
  sectionHeader: { marginBottom: 10, marginTop: 6 },
  sectionTitle: { fontSize: 15, fontWeight: '700' },
  emptySteps: { padding: 16, borderRadius: 10, borderWidth: 1, alignItems: 'center' },
  stepCard: { padding: 14, borderRadius: 10, borderWidth: 1, marginBottom: 10 },
  stepCircle: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  stepNum: { fontSize: 12, fontWeight: '700' },
  stepName: { fontSize: 13, fontWeight: '600' },
  stepTime: { fontSize: 11, marginTop: 1 },
  stepBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  stepBadgeText: { fontSize: 11, fontWeight: '600' },
  stepErrorBox: { marginTop: 8, padding: 8, borderRadius: 6 },
  stepErrorText: { fontSize: 12 },
  stepResultBox: { marginTop: 8, padding: 8, borderRadius: 6 },
  stepResultText: { fontSize: 11, fontFamily: 'monospace' }
});
