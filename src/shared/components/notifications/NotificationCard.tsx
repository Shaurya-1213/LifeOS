import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useNotificationActions } from '../../../modules/notifications/api/hooks';
import { Ionicons } from '@expo/vector-icons';

export function NotificationCard({ notification }: { notification: any }) {
  const { theme } = useAppTheme();
  const { read, dismiss, complete } = useNotificationActions();

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{notification.title}</Text>
        {notification.status === 'Pending' && <View style={[styles.dot, { backgroundColor: 'red' }]} />}
      </View>
      
      {notification.subtitle && <Text style={[styles.subtitle, { color: theme.colors.text + '90' }]}>{notification.subtitle}</Text>}
      {notification.description && <Text style={[styles.desc, { color: theme.colors.text + '70' }]}>{notification.description}</Text>}
      
      <View style={styles.actions}>
        {notification.actions?.map((action: any, index: number) => (
          <TouchableOpacity 
            key={index} 
            style={[styles.btn, { backgroundColor: theme.colors.primary }]}
            onPress={() => {
              if (action.actionType === 'Complete') complete(notification._id);
              // Handle other actions via navigation resolver
            }}
          >
            <Text style={styles.btnText}>{action.label}</Text>
          </TouchableOpacity>
        ))}
        {notification.status === 'Pending' && (
          <TouchableOpacity style={[styles.iconBtn]} onPress={() => dismiss(notification._id)}>
            <Ionicons name="close" size={20} color={theme.colors.text + '80'} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  title: { fontSize: 16, fontWeight: 'bold', flex: 1 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  subtitle: { fontSize: 14, fontWeight: '600', marginBottom: 4 },
  desc: { fontSize: 13, marginBottom: 12 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 8 },
  btn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  iconBtn: { padding: 6, marginLeft: 'auto' }
});
