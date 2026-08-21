import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useNotifications } from '@/modules/notifications/api/hooks';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useAuth } from '@/core/auth/AuthProvider';

export function HomeHeader() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: notifications } = useNotifications();
  const { activeWorkspaceId, availableWorkspaces } = useActiveWorkspaceStore();
  const auth = useAuth();

  const currentWorkspace = availableWorkspaces.find((w) => w.id === activeWorkspaceId) || {
    name: 'Dashboard',
    type: 'Personal',
  };

  const unreadCount = Array.isArray(notifications)
    ? notifications.filter((n: any) => !n.read && !n.isRead).length
    : 0;

  return (
    <View style={styles.container}>
      {/* Left: LifeOS Logo Mark */}
      <View style={styles.leftSection}>
        <View style={styles.logoBadge}>
          <Ionicons name="cube-outline" size={20} color="#818CF8" />
        </View>
        <Text style={styles.logoText}>LifeOS</Text>
      </View>

      {/* Center: Workspace / Dashboard */}
      <View style={styles.centerSection}>
        <Text style={styles.dashboardTitle} numberOfLines={1}>
          {currentWorkspace.name === 'Personal Workspace' || !currentWorkspace.name
            ? 'Dashboard'
            : currentWorkspace.name}
        </Text>
      </View>

      {/* Right: Notifications & Profile Avatar */}
      <View style={styles.rightSection}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate('NotificationCenter')}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
        >
          <Ionicons name="notifications-outline" size={22} color="#F8FAFC" />
          {unreadCount > 0 && <View style={styles.unreadDot} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.avatarButton}
          onPress={() => navigation.navigate('ProfileTab')}
          accessibilityRole="button"
          accessibilityLabel="User Profile and Settings"
        >
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitials}>S</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.07)',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(99, 102, 241, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(129, 140, 248, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: 0.2,
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  dashboardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.85)',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
    borderWidth: 1.5,
    borderColor: '#0B0F19',
  },
  avatarButton: {
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#6366F1',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
