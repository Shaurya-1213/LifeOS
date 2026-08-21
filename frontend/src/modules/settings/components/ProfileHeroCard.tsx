import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ProfileHeroCardProps {
  name: string;
  workspaceName: string;
  onEditPress?: () => void;
  onCameraPress?: () => void;
}

export function ProfileHeroCard({
  name,
  workspaceName,
  onEditPress,
  onCameraPress,
}: ProfileHeroCardProps) {
  // Extract initials from name
  const initials = name
    ? name
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'SM';

  return (
    <View style={styles.card}>
      {/* Left: Avatar with Camera Button */}
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.initialsText}>{initials || 'SM'}</Text>
        </View>

        <TouchableOpacity
          style={styles.cameraBtn}
          onPress={onCameraPress}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Change profile photo"
        >
          <Ionicons name="camera" size={13} color="#3B82F6" />
        </TouchableOpacity>
      </View>

      {/* Center: Info & Member Badge */}
      <View style={styles.infoWrapper}>
        <Text style={styles.nameText} numberOfLines={1} adjustsFontSizeToFit>
          {name || 'Shaurya'}
        </Text>
        <Text style={styles.workspaceText} numberOfLines={1}>
          {workspaceName || 'Personal Workspace'}
        </Text>

        <View style={styles.badgePill}>
          <Ionicons name="diamond" size={10} color="#38BDF8" style={styles.badgeIcon} />
          <Text style={styles.badgeText}>LifeOS Member</Text>
        </View>
      </View>

      {/* Right: Edit Button */}
      <TouchableOpacity
        style={styles.editBtn}
        onPress={onEditPress}
        activeOpacity={0.75}
        accessibilityRole="button"
        accessibilityLabel="Edit profile"
      >
        <Ionicons name="pencil" size={14} color="#FFFFFF" />
        <Text style={styles.editText}>Edit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    width: '100%',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 14,
    flexShrink: 0,
  },
  avatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#0E1422',
    borderWidth: 2,
    borderColor: 'rgba(99, 102, 241, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialsText: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  cameraBtn: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#111827',
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoWrapper: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 8,
  },
  nameText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  workspaceText: {
    fontSize: 13,
    color: '#AEB6C7',
    marginTop: 2,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.28)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  badgeIcon: {
    marginRight: 4,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#38BDF8',
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    flexShrink: 0,
  },
  editText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
