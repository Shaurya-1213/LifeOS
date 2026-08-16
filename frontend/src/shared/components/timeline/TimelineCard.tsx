import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

export function TimelineCard({ event }: { event: any }) {
  const { theme } = useAppTheme();

  return (
    <View style={styles.container}>
      {/* Timeline stem/dot */}
      <View style={styles.stemContainer}>
        <View style={[styles.dot, { backgroundColor: theme.colors.primary }]} />
        <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
      </View>

      {/* Card Content */}
      <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.text }]}>{event.title}</Text>
          <Text style={[styles.time, { color: theme.colors.text + '80' }]}>
            {new Date(event.occurredAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
        {event.description && (
          <Text style={[styles.description, { color: theme.colors.text + '90' }]}>{event.description}</Text>
        )}
        <View style={styles.footer}>
          <View style={[styles.badge, { backgroundColor: theme.colors.background }]}>
            <Text style={{ fontSize: 10, color: theme.colors.text }}>{event.provider}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 16 },
  stemContainer: { width: 32, alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6, marginTop: 12 },
  line: { width: 2, flex: 1, marginTop: 4 },
  card: { flex: 1, padding: 12, borderRadius: 12, borderWidth: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  title: { fontSize: 14, fontWeight: 'bold' },
  time: { fontSize: 12 },
  description: { fontSize: 14, marginBottom: 8 },
  footer: { flexDirection: 'row', justifyContent: 'flex-start' },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }
});
