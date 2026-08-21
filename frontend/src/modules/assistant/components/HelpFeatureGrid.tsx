import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface HelpFeatureGridProps {
  onSelectFeature: (featurePrompt: string) => void;
}

export function HelpFeatureGrid({ onSelectFeature }: HelpFeatureGridProps) {
  const features = [
    {
      id: 'plan_day',
      title: 'Plan Day',
      description: 'Get a smart plan\nfor your day',
      icon: 'sparkles' as const,
      iconColor: '#818CF8',
      iconBg: 'rgba(99, 102, 241, 0.15)',
      prompt: 'Help me plan my day with high priority focus items',
    },
    {
      id: 'tasks',
      title: 'Tasks',
      description: 'Manage & track\nyour tasks',
      icon: 'checkmark-circle-outline' as const,
      iconColor: '#10B981',
      iconBg: 'rgba(16, 185, 129, 0.15)',
      prompt: 'Show me my tasks overview and what requires attention',
    },
    {
      id: 'finance',
      title: 'Finance',
      description: 'Track spending &\nget insights',
      icon: 'cash-outline' as const,
      iconColor: '#F59E0B',
      iconBg: 'rgba(245, 158, 11, 0.15)',
      prompt: 'Analyze my spending and financial summary for this month',
    },
    {
      id: 'trips',
      title: 'Trips',
      description: 'Plan, track &\nprepare trips',
      icon: 'airplane-outline' as const,
      iconColor: '#A855F7',
      iconBg: 'rgba(168, 85, 247, 0.15)',
      prompt: 'Check my upcoming travel trips and prepare itinerary',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>LifeOS can help with</Text>

      <View style={styles.grid}>
        {features.map((feat) => (
          <TouchableOpacity
            key={feat.id}
            style={styles.card}
            onPress={() => onSelectFeature(feat.prompt)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={`${feat.title}: ${feat.description}`}
          >
            {/* Top Row: Icon on left, Chevron inside top right */}
            <View style={styles.cardTopRow}>
              <View style={[styles.iconCircle, { backgroundColor: feat.iconBg }]}>
                <Ionicons name={feat.icon} size={20} color={feat.iconColor} />
              </View>
              <Ionicons name="chevron-forward" size={16} color="rgba(255, 255, 255, 0.35)" />
            </View>

            {/* Bottom Content: Title & Description */}
            <View style={styles.textContainer}>
              <Text style={styles.cardTitle}>{feat.title}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>
                {feat.description}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.2,
    marginBottom: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  card: {
    width: '48%',
    height: 128,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 14,
    justifyContent: 'space-between',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    marginTop: 6,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 3,
  },
  cardDesc: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.55)',
    lineHeight: 15,
  },
});
