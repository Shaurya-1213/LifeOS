import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { usePersonalIntelligenceStore } from '@/core/intelligence/PersonalIntelligenceStore';

interface GreetingSectionProps {
  userName?: string;
  onFocusPress?: () => void;
}

export function GreetingSection({ userName = 'Shaurya', onFocusPress }: GreetingSectionProps) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const dailyPlan = usePersonalIntelligenceStore((s) => s.dailyPlan);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Good morning';
    if (hour >= 12 && hour < 17) return 'Good afternoon';
    if (hour >= 17 && hour < 22) return 'Good evening';
    return 'Good night';
  };

  const handleFocus = () => {
    if (onFocusPress) {
      onFocusPress();
    } else {
      navigation.navigate('AssistantScreen');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.greetingTitle}>
          {getGreeting()}, {userName}
        </Text>
        <Text style={styles.greetingSubtitle}>
          {dailyPlan?.summary || "Here's your overview for today."}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.focusButton}
        onPress={handleFocus}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Focus mode"
      >
        <Ionicons name="sparkles" size={15} color="#818CF8" />
        <Text style={styles.focusButtonText}>Focus</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 20,
    marginTop: 4,
  },
  textContainer: {
    flex: 1,
    paddingRight: 12,
  },
  greetingTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.3,
    lineHeight: 30,
  },
  greetingSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.65)',
    marginTop: 4,
    lineHeight: 20,
  },
  focusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(99, 102, 241, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(129, 140, 248, 0.3)',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    minHeight: 44,
    minWidth: 44,
    justifyContent: 'center',
  },
  focusButtonText: {
    color: '#A5B4FC',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
