import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { UserSession } from '../../../modules/security/types';

interface Props {
  session: UserSession;
  onRevoke: (id: string) => void;
  isCurrent?: boolean;
}

export function SessionCard({ session, onRevoke, isCurrent }: Props) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.info}>
        <Ionicons name={session.platform === 'web' ? 'globe-outline' : 'phone-portrait-outline'} size={24} color={theme.colors.primary} />
        <View style={styles.details}>
          <Text style={[styles.device, { color: theme.colors.text }]}>
            {session.deviceName || 'Unknown Device'} {isCurrent && '(Current)'}
          </Text>
          <Text style={[styles.meta, { color: theme.colors.text + '80' }]}>
            {session.ipAddress || 'Unknown IP'} • Last active: {new Date(session.lastActiveAt).toLocaleDateString()}
          </Text>
        </View>
      </View>
      {!isCurrent && (
        <TouchableOpacity onPress={() => onRevoke(session._id)} style={styles.revokeBtn}>
          <Text style={{ color: '#ef4444', fontWeight: 'bold' }}>Revoke</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  info: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  details: { marginLeft: 12 },
  device: { fontSize: 16, fontWeight: 'bold' },
  meta: { fontSize: 12, marginTop: 4 },
  revokeBtn: { padding: 8 }
});
