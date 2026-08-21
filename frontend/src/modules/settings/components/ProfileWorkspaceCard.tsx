import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ProfileWorkspaceCardProps {
  workspaceName: string;
  workspaceType?: string;
  onPress?: () => void;
}

export function ProfileWorkspaceCard({
  workspaceName,
  workspaceType = 'Personal',
  onPress,
}: ProfileWorkspaceCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityLabel={`Workspace: ${workspaceName}`}
    >
      {/* Left: Icon Container */}
      <View style={styles.iconCircle}>
        <Ionicons name="briefcase-outline" size={20} color="#3B82F6" />
      </View>

      {/* Middle: Titles */}
      <View style={styles.textWrapper}>
        <Text style={styles.label}>WORKSPACE</Text>
        <Text style={styles.title} numberOfLines={1}>
          {workspaceName || 'Personal Workspace'}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {workspaceType}
        </Text>
      </View>

      {/* Right: Chevron */}
      <Ionicons
        name="chevron-forward"
        size={20}
        color="rgba(255, 255, 255, 0.35)"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(59, 130, 246, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: '#AEB6C7',
    letterSpacing: 0.6,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 2,
  },
  subtitle: {
    fontSize: 13,
    color: '#AEB6C7',
    marginTop: 1,
  },
});
