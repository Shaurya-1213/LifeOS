import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useWorkspaceMembers } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';

export function WorkspaceMembersScreen() {
  const { theme } = useAppTheme();
  const { activeWorkspaceId, availableWorkspaces } = useActiveWorkspaceStore();
  const { data, isLoading, error, refetch } = useWorkspaceMembers(activeWorkspaceId);

  const currentWorkspace = availableWorkspaces.find((w) => w.id === activeWorkspaceId);
  const members = data?.data || [];

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'OWNER': return 'shield-checkmark';
      case 'ADMIN': return 'shield-half';
      default: return 'person';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'OWNER': return '#F59E0B';
      case 'ADMIN': return '#3B82F6';
      default: return theme.colors.text + '80';
    }
  };

  if (activeWorkspaceId === 'default') {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: theme.colors.background }]}>
        <Ionicons name="person-circle-outline" size={48} color={theme.colors.text + '40'} />
        <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>Personal Workspace</Text>
        <Text style={[styles.emptySubtitle, { color: theme.colors.text + '60' }]}>
          This is your personal workspace. Only you have access.
        </Text>
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: theme.colors.background }]}>
        <Ionicons name="warning-outline" size={32} color={theme.colors.danger} />
        <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>Failed to load members</Text>
        <TouchableOpacity
          style={[styles.retryButton, { borderColor: theme.colors.primary }]}
          onPress={() => refetch()}
        >
          <Text style={{ color: theme.colors.primary, fontWeight: '600' }}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Members</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '60' }]}>
          {currentWorkspace?.name || 'Workspace'} · {members.length} member{members.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={members}
        keyExtractor={(item, index) => `${item.userId}-${index}`}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        renderItem={({ item }) => (
          <View style={[styles.memberCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <View style={[styles.avatar, { backgroundColor: getRoleColor(item.role) + '20' }]}>
              <Ionicons name={getRoleIcon(item.role) as any} size={20} color={getRoleColor(item.role)} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.memberName, { color: theme.colors.text }]}>{item.userId}</Text>
              <Text style={[styles.memberRole, { color: getRoleColor(item.role) }]}>{item.role}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={[styles.emptySubtitle, { color: theme.colors.text + '60' }]}>No members found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { justifyContent: 'center', alignItems: 'center', flex: 1, gap: 8 },
  header: { padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 4 },
  memberCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8, gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  memberName: { fontSize: 15, fontWeight: '600' },
  memberRole: { fontSize: 12, fontWeight: '500', marginTop: 2 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 8 },
  emptySubtitle: { fontSize: 14, textAlign: 'center', maxWidth: 280 },
  retryButton: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 6, marginTop: 8 },
});
