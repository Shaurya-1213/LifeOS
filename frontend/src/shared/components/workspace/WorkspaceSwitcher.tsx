import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useActiveWorkspaceStore, WorkspaceItem } from '@/core/workspace/ActiveWorkspaceStore';
import { useQueryClient } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { HapticService } from '@/core/feedback/HapticService';
import { useToastStore } from '../feedback/FeedbackToast';

// Query keys that are workspace-sensitive and must be invalidated on switch
const WORKSPACE_SCOPED_QUERY_KEYS = [
  'dashboard',
  'timeline',
  'notifications',
  'intelligence',
  'globalSearch',
  'sync',
  'workflows',
];

export function WorkspaceSwitcher() {
  const { theme } = useAppTheme();
  const queryClient = useQueryClient();
  const [modalVisible, setModalVisible] = useState(false);

  const {
    activeWorkspaceId,
    availableWorkspaces,
    isLoading,
    error,
    switchWorkspace,
    fetchWorkspaces,
  } = useActiveWorkspaceStore();

  const currentWorkspace =
    availableWorkspaces.find((w) => w.id === activeWorkspaceId) || availableWorkspaces[0] || {
      id: 'default',
      name: 'Personal Workspace',
      type: 'Personal',
    };

  const handleSelectWorkspace = useCallback(async (workspace: WorkspaceItem) => {
    if (workspace.id === activeWorkspaceId) {
      setModalVisible(false);
      return;
    }

    HapticService.selection();

    // Switch workspace in store (which updates storage & header interceptor)
    await switchWorkspace(workspace.id);

    // Invalidate all workspace-scoped queries to prevent stale data
    for (const key of WORKSPACE_SCOPED_QUERY_KEYS) {
      queryClient.invalidateQueries({ queryKey: [key] });
    }

    useToastStore.getState().showToast(`Switched to ${workspace.name}`, 'info');
    setModalVisible(false);
  }, [activeWorkspaceId, switchWorkspace, queryClient]);

  const handleRetry = useCallback(() => {
    fetchWorkspaces();
  }, [fetchWorkspaces]);

  const handleOpen = useCallback(() => {
    setModalVisible(true);
    // Refresh workspace list when opening
    fetchWorkspaces();
  }, [fetchWorkspaces]);

  const renderWorkspaceItem = ({ item }: { item: WorkspaceItem }) => {
    const isSelected = item.id === activeWorkspaceId;
    return (
      <TouchableOpacity
        style={[
          styles.workspaceOption,
          {
            backgroundColor: isSelected ? theme.colors.primary + '15' : 'transparent',
            borderColor: isSelected ? theme.colors.primary : theme.colors.border + '50',
          },
        ]}
        onPress={() => handleSelectWorkspace(item)}
      >
        <Ionicons
          name={item.type === 'Personal' ? 'person-circle-outline' : 'business-outline'}
          size={20}
          color={isSelected ? theme.colors.primary : theme.colors.text + '80'}
        />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={[styles.optionName, { color: theme.colors.text, fontWeight: isSelected ? '700' : '500' }]}>
            {item.name}
          </Text>
          <Text style={[styles.optionType, { color: theme.colors.text + '60' }]}>
            {item.type || 'Workspace'}{item.role ? ` · ${item.role}` : ''}
          </Text>
        </View>
        {isSelected && <Ionicons name="checkmark-circle" size={20} color={theme.colors.primary} />}
      </TouchableOpacity>
    );
  };

  const renderModalContent = () => {
    if (isLoading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
          <Text style={[styles.statusText, { color: theme.colors.text + '80' }]}>Loading workspaces...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centerContainer}>
          <Ionicons name="warning-outline" size={28} color={theme.colors.warning} />
          <Text style={[styles.statusText, { color: theme.colors.text + '80' }]}>Failed to load workspaces</Text>
          <TouchableOpacity
            style={[styles.retryButton, { borderColor: theme.colors.primary }]}
            onPress={handleRetry}
          >
            <Text style={{ color: theme.colors.primary, fontWeight: '600' }}>Retry</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (availableWorkspaces.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <Ionicons name="briefcase-outline" size={28} color={theme.colors.text + '40'} />
          <Text style={[styles.statusText, { color: theme.colors.text + '60' }]}>No workspaces available</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={availableWorkspaces}
        keyExtractor={(item) => item.id}
        renderItem={renderWorkspaceItem}
      />
    );
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.switcherChip, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        onPress={handleOpen}
      >
        <Ionicons name="briefcase-outline" size={14} color={theme.colors.primary} />
        <Text style={[styles.chipText, { color: theme.colors.text }]} numberOfLines={1}>
          {currentWorkspace.name}
        </Text>
        <Ionicons name="chevron-down" size={14} color={theme.colors.text + '80'} />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={[styles.modalContent, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Switch Workspace</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={20} color={theme.colors.text + '80'} />
              </TouchableOpacity>
            </View>

            {renderModalContent()}
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  switcherChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    maxWidth: 200,
  },
  chipText: { fontSize: 12, fontWeight: '600', flexShrink: 1 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: { fontSize: 17, fontWeight: 'bold' },
  workspaceOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  optionName: { fontSize: 14 },
  optionType: { fontSize: 11, marginTop: 2 },
  centerContainer: {
    alignItems: 'center',
    paddingVertical: 32,
    gap: 8,
  },
  statusText: { fontSize: 13, marginTop: 4 },
  retryButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginTop: 8,
  },
});
