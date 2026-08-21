import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SuggestionItem {
  id: string;
  title: string;
  subtitle: string;
  prompt: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

const SUGGESTIONS: SuggestionItem[] = [
  {
    id: 's1',
    title: 'What should I focus on today?',
    subtitle: 'Ask LifeOS AI',
    prompt: 'What should I focus on today?',
    icon: 'sparkles',
    color: '#818CF8',
  },
  {
    id: 's2',
    title: 'Show my recent expenses',
    subtitle: 'Ask LifeOS AI',
    prompt: 'Show my recent expenses and financial breakdown',
    icon: 'bar-chart-outline',
    color: '#22C55E',
  },
  {
    id: 's3',
    title: "What's coming up this week?",
    subtitle: 'Ask LifeOS AI',
    prompt: "What's coming up this week across all my domains?",
    icon: 'notifications-outline',
    color: '#F59E0B',
  },
];

interface SuggestedQueriesSectionProps {
  onSelectSuggestion: (prompt: string) => void;
}

export function SuggestedQueriesSection({
  onSelectSuggestion,
}: SuggestedQueriesSectionProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Suggested for you</Text>

      <View style={styles.list}>
        {SUGGESTIONS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => onSelectSuggestion(item.prompt)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={`${item.title}: ${item.subtitle}`}
          >
            {/* Left Icon Area */}
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: item.color + '18', borderColor: item.color + '38' },
              ]}
            >
              <Ionicons name={item.icon} size={18} color={item.color} />
            </View>

            {/* Middle Text Area */}
            <View style={styles.textWrapper}>
              <Text style={styles.cardTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.cardSubtitle} numberOfLines={1}>
                {item.subtitle}
              </Text>
            </View>

            {/* Right Chevron */}
            <Ionicons
              name="chevron-forward"
              size={18}
              color="rgba(255, 255, 255, 0.35)"
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
    marginBottom: 12,
  },
  list: {
    gap: 10,
  },
  card: {
    height: 72,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.5)',
  },
});
