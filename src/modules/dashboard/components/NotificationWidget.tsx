import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNotifications } from '../../notifications/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

export function NotificationWidget() {
  const { theme } = useAppTheme();
  const { data, isLoading } = useNotifications();

  if (isLoading) {
    return <Text style={{ color: theme.colors.text }}>Loading Notifications...</Text>;
  }

  const unreadCount = data?.filter((n: any) => !n.read)?.length || 0;

  if (unreadCount === 0) {
    return null; // Don't show widget if no unread notifications
  }

  return (
    <TouchableOpacity style={[styles.widget, { backgroundColor: theme.colors.primary + '20', borderColor: theme.colors.primary }]}>
      <Ionicons name="notifications" size={24} color={theme.colors.primary} />
      <View style={{ marginLeft: 16, flex: 1 }}>
        <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  widget: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 }
});
