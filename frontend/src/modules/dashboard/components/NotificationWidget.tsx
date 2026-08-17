import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNotifications } from '../../notifications/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function NotificationWidget() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data, isLoading } = useNotifications();

  if (isLoading || !Array.isArray(data)) {
    return null;
  }

  const unreadItems = data.filter((n: any) => n.status === 'Pending' || (!n.read && n.status !== 'Read'));
  const unreadCount = unreadItems.length;

  if (unreadCount === 0) {
    return null;
  }

  const topItem = unreadItems[0];

  return (
    <TouchableOpacity
      style={[styles.widget, { backgroundColor: theme.colors.primary + '15', borderColor: theme.colors.primary }]}
      onPress={() => navigation.navigate('Notifications')}
    >
      <Ionicons name="notifications" size={24} color={theme.colors.primary} />
      <View style={{ marginLeft: 14, flex: 1 }}>
        <Text style={{ color: theme.colors.text, fontWeight: 'bold', fontSize: 14 }}>
          {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
        </Text>
        <Text style={{ color: theme.colors.text + '90', fontSize: 12, marginTop: 2 }} numberOfLines={1}>
          {topItem?.title || 'Tap to view all alerts and reminders'}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={theme.colors.text + '80'} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  widget: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 14,
  },
});
