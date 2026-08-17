import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useWorkspaceMembers } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function WorkspaceSettingsScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation();
  const { activeWorkspaceId, availableWorkspaces } = useActiveWorkspaceStore();
  const { data: membersData } = useWorkspaceMembers(activeWorkspaceId);

  const currentWorkspace = availableWorkspaces.find((w) => w.id === activeWorkspaceId) || {
    id: 'default',
    name: 'Personal Workspace',
    type: 'Personal',
    role: 'OWNER',
  };

  const members = membersData?.data || [];
  const memberCount = activeWorkspaceId === 'default' ? 1 : members.length;
  const userRole = currentWorkspace.role || 'MEMBER';
  const canEdit = userRole === 'OWNER' || userRole === 'ADMIN';

  const renderInfoRow = (icon: string, label: string, value: string) => (
    <View style={[styles.infoRow, { borderBottomColor: theme.colors.border + '30' }]}>
      <View style={styles.infoLabel}>
        <Ionicons name={icon as any} size={18} color={theme.colors.primary} />
        <Text style={[styles.labelText, { color: theme.colors.text + '80' }]}>{label}</Text>
      </View>
      <Text style={[styles.valueText, { color: theme.colors.text }]}>{value}</Text>
    </View>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Workspace Settings</Text>

        <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          {renderInfoRow('briefcase-outline', 'Name', currentWorkspace.name)}
          {renderInfoRow('layers-outline', 'Type', currentWorkspace.type || 'Workspace')}
          {renderInfoRow('shield-checkmark-outline', 'Your Role', userRole)}
          {renderInfoRow('people-outline', 'Members', `${memberCount} member${memberCount !== 1 ? 's' : ''}`)}
          {currentWorkspace.description ? renderInfoRow('document-text-outline', 'Description', currentWorkspace.description) : null}
        </View>

        {activeWorkspaceId !== 'default' && (
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
            onPress={() => (navigation as any).navigate('WorkspaceMembersScreen')}
          >
            <Ionicons name="people-outline" size={20} color={theme.colors.primary} />
            <Text style={[styles.actionText, { color: theme.colors.text }]}>View Members</Text>
            <Ionicons name="chevron-forward" size={18} color={theme.colors.text + '40'} />
          </TouchableOpacity>
        )}

        {canEdit && activeWorkspaceId !== 'default' && (
          <View style={[styles.adminSection, { borderTopColor: theme.colors.border + '30' }]}>
            <Text style={[styles.adminLabel, { color: theme.colors.text + '60' }]}>
              Owner & Admin Controls
            </Text>
            <Text style={[styles.adminHint, { color: theme.colors.text + '40' }]}>
              Workspace editing and member management can be done via the API. Full UI controls are coming in a future sprint.
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  card: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderBottomWidth: 1 },
  infoLabel: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  labelText: { fontSize: 14 },
  valueText: { fontSize: 14, fontWeight: '600', maxWidth: 180, textAlign: 'right' },
  actionButton: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginTop: 16 },
  actionText: { flex: 1, fontSize: 15, fontWeight: '500' },
  adminSection: { borderTopWidth: 1, marginTop: 24, paddingTop: 16 },
  adminLabel: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  adminHint: { fontSize: 12, lineHeight: 18 },
});
