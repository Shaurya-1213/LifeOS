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

  if (isLoading) {
    return null;
  }

  const unreadCount = data?.filter((n: any) => !n.read)?.length || 0;

  if (unreadCount === 0) {
    return null;
  }

  return (
    <TouchableOpacity
      style={[styles.widget, { backgroundColor: theme.colors.primary + '15', borderColor: theme.colors.primary }]}
      onPress={() => navigation.navigate('Notifications')}
    >
      <Ionicons name="notifications" size={24} color={theme.colors.primary} />
      <View style={{ marginLeft: 16, flex: 1 }}>
        <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>
          You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
        </Text>
        <Text style={{ color: theme.colors.text + '80', fontSize: 12, marginTop: 2 }}>
          Tap to view all alerts and reminders
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={theme.colors.text + '80'} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  widget: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 12 }
});
