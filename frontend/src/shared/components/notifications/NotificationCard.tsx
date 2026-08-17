import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useNotificationActions } from '../../../modules/notifications/api/hooks';
import { NavigationResolver } from '../../../modules/search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { HapticService } from '../../../core/feedback/HapticService';

export function NotificationCard({ notification }: { notification: any }) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { read, dismiss, complete, deleteNotification } = useNotificationActions();

  const isUnread = notification.status === 'Pending';
  const priority = notification.priority || 1;

  const handleCardPress = () => {
    if (priority >= 4) {
      HapticService.warning();
    } else {
      HapticService.selection();
    }

    if (isUnread) {
      read(notification._id);
    }

    if (notification.actions?.[0]?.payload) {
      NavigationResolver.navigate(navigation, notification.actions[0].payload);
    } else if (notification.entityType && notification.entityId) {
      NavigationResolver.navigate(navigation, {
        entityType: notification.entityType,
        entityId: notification.entityId,
      });
    }
  };

  const getPriorityColor = () => {
    if (priority >= 4) return '#EF4444';
    if (priority === 3) return '#D97706';
    return '#3B82F6';
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handleCardPress}
      style={[
        styles.card,
        {
          backgroundColor: isUnread ? theme.colors.card : theme.colors.card + '90',
          borderColor: isUnread ? getPriorityColor() + '60' : theme.colors.border,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.providerBadge}>
          <Text style={[styles.providerText, { color: getPriorityColor() }]}>
            {notification.providerName || notification.entityType || 'System'}
          </Text>
        </View>
        <View style={styles.headerRight}>
          <Text style={[styles.timeText, { color: theme.colors.text + '60' }]}>
            {notification.scheduledFor ? new Date(notification.scheduledFor).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
          </Text>
          {isUnread && <View style={[styles.dot, { backgroundColor: getPriorityColor() }]} />}
        </View>
      </View>

      <Text style={[styles.title, { color: theme.colors.text }]}>{notification.title}</Text>
      {notification.subtitle && (
        <Text style={[styles.subtitle, { color: theme.colors.text + '90' }]}>{notification.subtitle}</Text>
      )}
      {notification.description && (
        <Text style={[styles.desc, { color: theme.colors.text + '70' }]}>{notification.description}</Text>
      )}

      <View style={styles.footerRow}>
        <View style={styles.actionButtons}>
          {notification.actions?.map((action: any, index: number) => (
            <TouchableOpacity
              key={index}
              style={[styles.btn, { backgroundColor: theme.colors.primary }]}
              onPress={() => {
                if (action.actionType === 'Complete') {
                  complete(notification._id);
                } else if (action.payload) {
                  NavigationResolver.navigate(navigation, action.payload);
                }
              }}
            >
              <Text style={styles.btnText}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.iconActions}>
          {isUnread ? (
            <TouchableOpacity style={styles.iconBtn} onPress={() => dismiss(notification._id)}>
              <Ionicons name="eye-off-outline" size={18} color={theme.colors.text + '80'} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.iconBtn} onPress={() => deleteNotification(notification._id)}>
              <Ionicons name="trash-outline" size={18} color="#EF4444" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  providerBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
  },
  providerText: { fontSize: 11, fontWeight: '700' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  timeText: { fontSize: 11 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  title: { fontSize: 15, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { fontSize: 13, fontWeight: '600', marginBottom: 4 },
  desc: { fontSize: 12, lineHeight: 17, marginBottom: 10 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  actionButtons: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', flex: 1 },
  btn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  btnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 11 },
  iconActions: { flexDirection: 'row', gap: 4, marginLeft: 8 },
  iconBtn: { padding: 4 },
});
