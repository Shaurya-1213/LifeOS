import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNotifications } from '../../../modules/notifications/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';

export function NotificationBadge() {
  const { theme } = useAppTheme();
  const { data } = useNotifications();

  const unreadCount = Array.isArray(data)
    ? data.filter(n => n?.status === 'Pending').length
    : 0;

  if (unreadCount === 0) return null;

  return (
    <View style={[styles.badge, { backgroundColor: 'red' }]}>
      <Text style={styles.text}>{unreadCount > 99 ? '99+' : unreadCount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    zIndex: 10
  },
  text: { color: 'white', fontSize: 10, fontWeight: 'bold' }
});
