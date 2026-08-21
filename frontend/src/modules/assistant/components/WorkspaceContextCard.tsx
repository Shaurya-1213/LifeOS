import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

interface WorkspaceContextCardProps {
  onPress?: () => void;
}

export function WorkspaceContextCard({ onPress }: WorkspaceContextCardProps) {
  const { activeWorkspaceId, availableWorkspaces } = useActiveWorkspaceStore();

  const currentWorkspace = availableWorkspaces.find((w) => w.id === activeWorkspaceId) || {
    name: 'Personal Workspace',
    type: 'Personal',
  };

  const todayStr = new Date().toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityLabel={`Current workspace: ${currentWorkspace.name}`}
    >
      {/* Left: Blue Briefcase Icon Container */}
      <View style={styles.iconContainer}>
        <Ionicons name="briefcase-outline" size={20} color="#3B82F6" />
      </View>

      {/* Center: Workspace Name & Date */}
      <View style={styles.textContainer}>
        <Text style={styles.workspaceName} numberOfLines={1}>
          {currentWorkspace.name || 'Personal Workspace'}
        </Text>
        <Text style={styles.dateSubtext}>Today • {todayStr}</Text>
      </View>

      {/* Right: Chevron Arrow */}
      <Ionicons name="chevron-forward" size={18} color="rgba(255, 255, 255, 0.4)" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginHorizontal: 16,
    marginBottom: 24,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: 'rgba(59, 130, 246, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  workspaceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
    letterSpacing: -0.1,
  },
  dateSubtext: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.55)',
    marginTop: 3,
  },
});
