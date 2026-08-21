import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface TryAskingSectionProps {
  onSelectPrompt: (promptText: string) => void;
}

const PROMPTS = [
  {
    id: 'p1',
    text: 'What should\nI focus on?',
    rawPrompt: 'What should I focus on today?',
    icon: 'sparkles' as const,
    iconColor: '#818CF8',
  },
  {
    id: 'p2',
    text: 'Plan\nmy day',
    rawPrompt: 'Plan my day with smart priorities',
    icon: 'calendar-outline' as const,
    iconColor: '#3B82F6',
  },
  {
    id: 'p3',
    text: "What's\noverdue?",
    rawPrompt: "What tasks or items are overdue?",
    icon: 'list-outline' as const,
    iconColor: '#10B981',
  },
  {
    id: 'p4',
    text: "What's\nnext?",
    rawPrompt: "What is coming up next on my schedule?",
    icon: 'notifications-outline' as const,
    iconColor: '#A855F7',
  },
  {
    id: 'p5',
    text: 'Find my\ndocuments',
    rawPrompt: 'Search and find my recent documents',
    icon: 'document-text-outline' as const,
    iconColor: '#F59E0B',
  },
];

export function TryAskingSection({ onSelectPrompt }: TryAskingSectionProps) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Try asking</Text>
        <TouchableOpacity
          onPress={() => onSelectPrompt('Give me a full overview of all my life domains')}
          accessibilityRole="button"
          accessibilityLabel="View all prompts"
        >
          <Text style={styles.viewAllText}>View all</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Prompt Cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {PROMPTS.map((p) => (
          <TouchableOpacity
            key={p.id}
            style={styles.card}
            onPress={() => onSelectPrompt(p.rawPrompt)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={p.rawPrompt}
          >
            <View style={styles.iconContainer}>
              <Ionicons name={p.icon} size={18} color={p.iconColor} />
            </View>
            <Text style={styles.cardText} numberOfLines={2}>
              {p.text}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  title: {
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
  scrollContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  card: {
    width: 148,
    height: 76,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
    lineHeight: 18,
    flex: 1,
  },
});
