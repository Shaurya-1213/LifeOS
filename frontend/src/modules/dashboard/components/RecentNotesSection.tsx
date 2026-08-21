import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useMemories } from '@/modules/memories/api/hooks';

export function RecentNotesSection() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: memories } = useMemories();

  const latestMemory = Array.isArray(memories) && memories.length > 0 ? memories[0] : null;

  const noteTitle = latestMemory?.title || 'Ideas for LifeOS';
  const noteSnippet = latestMemory?.description
    ? `• ${latestMemory.description}`
    : '• Build habit tracking';
  const noteTime = latestMemory?.date
    ? new Date(latestMemory.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    : '2h ago';

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Notes</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('MemoriesStack', { screen: 'MemoryDashboard' })}
          accessibilityRole="button"
          accessibilityLabel="View all notes and memories"
        >
          <Text style={styles.viewAllText}>View all</Text>
        </TouchableOpacity>
      </View>

      {/* Note Card */}
      <TouchableOpacity
        style={styles.noteCard}
        onPress={() => navigation.navigate('MemoriesStack', { screen: 'MemoryDashboard' })}
        activeOpacity={0.75}
        accessibilityRole="button"
        accessibilityLabel={`${noteTitle}: ${noteSnippet}`}
      >
        {/* Left Icon Squircle */}
        <View style={styles.iconBox}>
          <Ionicons name="document-text-outline" size={20} color="rgba(255, 255, 255, 0.75)" />
        </View>

        {/* Note Details */}
        <View style={styles.detailsBox}>
          <Text style={styles.noteTitle} numberOfLines={1}>
            {noteTitle}
          </Text>
          <Text style={styles.noteSnippet} numberOfLines={1}>
            {noteSnippet}
          </Text>
        </View>

        {/* Right Timestamp */}
        <Text style={styles.timeText}>{noteTime}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.2,
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6',
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.07)',
    minHeight: 64,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  detailsBox: {
    flex: 1,
    paddingRight: 8,
  },
  noteTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  noteSnippet: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.55)',
    marginTop: 3,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.45)',
  },
});
