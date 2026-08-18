import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useWorkflowExecution, useApproveExecution, useRejectExecution, useRetryExecution, useRecoverExecution } from '../api/hooks';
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
  const recoverMutation = useRecoverExecution();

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
  const isWaitingNetwork = execution.status === 'WAITING_FOR_NETWORK';
  const isFailed = execution.status === 'FAILED';
  const isDeadLetter = execution.status === 'DEAD_LETTER';
  const isCompleted = execution.status === 'COMPLETED';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
      case 'Success':
        return '#10B981';
      case 'WAITING_CONFIRMATION':
        return '#F59E0B';
      case 'WAITING_FOR_NETWORK':
        return '#3B82F6';
      case 'DEAD_LETTER':
        return '#8B5CF6';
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
      await rejectMutation.mutateAsync({ id: execution.executionId || execution._id });
      HapticService.success();
      useToastStore.getState().showToast('Execution rejected', 'info');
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
      useToastStore.getState().showToast('Execution retry initiated', 'success');
      refetch();
    } catch (e: any) {
      HapticService.error();
      useToastStore.getState().showToast(e?.message || 'Retry failed', 'error');
    }
  };

  const handleRecover = async () => {
    try {
      HapticService.selection();
      await recoverMutation.mutateAsync(execution.executionId || execution._id);
      HapticService.success();
      useToastStore.getState().showToast('Dead-letter execution recovered and resumed', 'success');
      refetch();
    } catch (e: any) {
      HapticService.error();
      useToastStore.getState().showToast(e?.message || 'Recovery failed', 'error');
    }
  };

  const statusColor = getStatusColor(execution.status);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header Card */}
      <View style={[styles.headerCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.rowBetween}>
          <TouchableOpacity style={styles.backBtnRow} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={20} color={theme.colors.primary} />
            <Text style={[styles.backText, { color: theme.colors.primary }]}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => refetch()} style={styles.refreshBtn}>
            <Ionicons name={isRefetching ? "sync" : "refresh-outline"} size={20} color={theme.colors.text + '80'} />
          </TouchableOpacity>
        </View>

        <Text style={[styles.title, { color: theme.colors.text }]}>
          {execution.workflowName || 'Workflow Execution'}
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          ID: {execution.executionId}
        </Text>

        <View style={styles.badgeRow}>
          <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
            <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
            <Text style={[styles.statusBadgeText, { color: statusColor }]}>{execution.status}</Text>
          </View>
          <View style={[styles.typeBadge, { backgroundColor: theme.colors.background }]}>
            <Text style={[styles.typeBadgeText, { color: theme.colors.text + '90' }]}>
              {execution.triggerType}
            </Text>
          </View>
        </View>

        {/* Metadata Grid */}
        <View style={styles.metaGrid}>
          <View style={styles.metaItem}>
            <Text style={[styles.metaLabel, { color: theme.colors.text + '80' }]}>Workspace</Text>
            <Text style={[styles.metaVal, { color: theme.colors.text }]}>{execution.workspaceId}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={[styles.metaLabel, { color: theme.colors.text + '80' }]}>Attempt</Text>
            <Text style={[styles.metaVal, { color: theme.colors.text }]}>
              {execution.attempt || 1} / {execution.maxAttempts || 3}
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

      {/* Waiting for Network Banner */}
      {isWaitingNetwork && (
        <View style={[styles.confirmationCard, { backgroundColor: '#DBEAFE', borderColor: '#3B82F6' }]}>
          <View style={styles.row}>
            <Ionicons name="cloud-offline-outline" size={24} color="#2563EB" />
            <Text style={[styles.confirmationTitle, { color: '#1E40AF' }]}>Waiting for Connection</Text>
          </View>
          <Text style={[styles.confirmationDesc, { color: '#1E3A8A' }]}>
            This action requires network access and will automatically resume once connection is re-established.
          </Text>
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

      {/* Dead-Letter Card */}
      {isDeadLetter && (
        <View style={[styles.failureCard, { backgroundColor: '#8B5CF615', borderColor: '#8B5CF6' }]}>
          <View style={styles.row}>
            <Ionicons name="file-tray-full" size={22} color="#8B5CF6" />
            <Text style={[styles.failureTitle, { color: '#8B5CF6' }]}>Dead-Letter Queue</Text>
          </View>
          <Text style={[styles.failureError, { color: theme.colors.text }]}>
            {execution.lastError || 'Execution exceeded maximum retry attempts or failed during a non-idempotent action.'}
          </Text>
          <TouchableOpacity style={[styles.retryBtn, { backgroundColor: '#8B5CF6' }]} onPress={handleRecover}>
            <Ionicons name="play-skip-forward" size={18} color="#FFFFFF" />
            <Text style={styles.retryBtnText}>Recover Execution</Text>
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
            </View>
          );
        })
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12
  },
  backBtn: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 8
  },
  headerCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  backBtnRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  backText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4
  },
  refreshBtn: {
    padding: 4
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: 'bold'
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6
  },
  typeBadgeText: {
    fontSize: 12,
    fontWeight: '600'
  },
  metaGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#00000015'
  },
  metaItem: {
    alignItems: 'center'
  },
  metaLabel: {
    fontSize: 11,
    textTransform: 'uppercase',
    fontWeight: '600'
  },
  metaVal: {
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 2
  },
  confirmationCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16
  },
  confirmationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#92400E',
    marginLeft: 8
  },
  confirmationDesc: {
    fontSize: 13,
    color: '#78350F',
    marginTop: 6,
    lineHeight: 18
  },
  confirmActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 14
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8
  },
  rejectBtn: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FCA5A5'
  },
  rejectBtnText: {
    color: '#EF4444',
    fontWeight: '600',
    fontSize: 13,
    marginLeft: 4
  },
  approveBtn: {
    backgroundColor: '#10B981'
  },
  approveBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
    marginLeft: 4
  },
  failureCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16
  },
  failureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 6
  },
  failureError: {
    fontSize: 13,
    marginTop: 6,
    lineHeight: 18
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12
  },
  retryBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 6
  },
  sectionHeader: {
    marginBottom: 10
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  emptySteps: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center'
  },
  stepCard: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 10
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center'
  },
  stepNum: {
    fontWeight: 'bold',
    fontSize: 12
  },
  stepName: {
    fontSize: 14,
    fontWeight: '600'
  },
  stepTime: {
    fontSize: 11
  },
  stepBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4
  },
  stepBadgeText: {
    fontSize: 11,
    fontWeight: 'bold'
  },
  stepErrorBox: {
    marginTop: 8,
    padding: 8,
    borderRadius: 6
  },
  stepErrorText: {
    fontSize: 12
  }
});
