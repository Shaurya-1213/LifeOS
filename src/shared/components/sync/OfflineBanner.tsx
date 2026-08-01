import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useSyncStore } from '../../modules/sync/state/SyncStore';
import { Ionicons } from '@expo/vector-icons';

export function OfflineBanner() {
  const { theme } = useAppTheme();
  const isOnline = useSyncStore(s => s.isOnline);

  if (isOnline) return null;

  return (
    <View style={[styles.banner, { backgroundColor: theme.colors.notification }]}>
      <Ionicons name="cloud-offline" size={16} color="white" />
      <Text style={[styles.text, { color: 'white' }]}>You are offline. Changes will sync automatically when reconnected.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { flexDirection: 'row', padding: 8, justifyContent: 'center', alignItems: 'center', gap: 8 },
  text: { fontSize: 12, fontWeight: 'bold' }
});
