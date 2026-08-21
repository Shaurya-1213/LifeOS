import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

interface AssistantHeaderProps {
  onHistoryPress?: () => void;
}

export function AssistantHeader({ onHistoryPress }: AssistantHeaderProps) {
  return (
    <View style={styles.container}>
      {/* Left: Gradient AI Sparkle Mark & Title */}
      <View style={styles.leftSection}>
        <View style={styles.iconContainer}>
          <Svg width={36} height={36} viewBox="0 0 36 36">
            <Defs>
              <SvgLinearGradient id="headerSparkleGrad" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0%" stopColor="#818CF8" />
                <Stop offset="50%" stopColor="#6366F1" />
                <Stop offset="100%" stopColor="#3B82F6" />
              </SvgLinearGradient>
            </Defs>
            {/* 4-pointed main sparkle star */}
            <Path
              d="M18 2 C18 10 22 14 30 18 C22 22 18 26 18 34 C18 26 14 22 6 18 C14 14 18 10 18 2 Z"
              fill="url(#headerSparkleGrad)"
            />
            {/* Small offset sparkle */}
            <Path
              d="M28 6 C28 8 29 9 31 10 C29 11 28 12 28 14 C28 12 27 11 25 10 C27 9 28 8 28 6 Z"
              fill="#A5B4FC"
            />
          </Svg>
        </View>
        <Text style={styles.title}>LifeOS AI</Text>
      </View>

      {/* Right: History Button */}
      <TouchableOpacity
        style={styles.historyButton}
        onPress={onHistoryPress}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel="Conversation history"
      >
        <Ionicons name="time-outline" size={22} color="#E2E8F0" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.2,
  },
  historyButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.09)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
