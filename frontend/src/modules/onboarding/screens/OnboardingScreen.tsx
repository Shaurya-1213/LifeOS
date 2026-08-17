import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { storageAdapter } from '@/core/storage/StorageAdapter';
import { HapticService } from '@/core/feedback/HapticService';

const ONBOARDING_STORAGE_KEY = 'lifeos_onboarding_completed';

interface OnboardingStep {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  title: string;
  subtitle: string;
  description: string;
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    icon: 'planet-outline',
    color: '#3B82F6',
    title: 'Welcome to LifeOS',
    subtitle: 'Your Centralized Personal Operating System',
    description:
      'Unify all dimensions of your life — finance, travel, vehicle maintenance, family, memories, food, entertainment, and documents in one cohesive app.',
  },
  {
    icon: 'grid-outline',
    color: '#8B5CF6',
    title: 'Command Center 2.0',
    subtitle: 'Adaptive Intelligence at a Glance',
    description:
      'Your Command Center adapts to your daily routine, pinning critical alerts, upcoming trips, vehicle service warnings, and personalized widgets.',
  },
  {
    icon: 'cloud-offline-outline',
    color: '#10B981',
    title: 'Offline-First & Resilient',
    subtitle: 'Work Anywhere, Sync Seamlessly',
    description:
      'Make edits even without internet. Changes are queued locally and automatically synchronized with built-in conflict resolution when you reconnect.',
  },
  {
    icon: 'sparkles-outline',
    color: '#F59E0B',
    title: 'Ask LifeOS AI',
    subtitle: 'Context-Aware Life Assistant',
    description:
      'Ask questions about your finances, documents, upcoming trips, and reminders. Your AI assistant respects strict privacy boundaries with zero external data sharing.',
  },
];

export function OnboardingScreen({ onComplete }: { onComplete: () => void }) {
  const { theme } = useAppTheme();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = async () => {
    HapticService.selection();
    if (currentStep < ONBOARDING_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      await finishOnboarding();
    }
  };

  const handleSkip = async () => {
    HapticService.selection();
    await finishOnboarding();
  };

  const finishOnboarding = async () => {
    await storageAdapter.set(ONBOARDING_STORAGE_KEY, true);
    HapticService.success();
    onComplete();
  };

  const step = ONBOARDING_STEPS[currentStep];
  const isLastStep = currentStep === ONBOARDING_STEPS.length - 1;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.topBar}>
        <View style={styles.badge}>
          <Text style={[styles.badgeText, { color: theme.colors.primary }]}>
            Step {currentStep + 1} of {ONBOARDING_STEPS.length}
          </Text>
        </View>
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <Text style={[styles.skipText, { color: theme.colors.text + '80' }]}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: step.color + '15', borderColor: step.color + '30' }]}>
          <Ionicons name={step.icon} size={64} color={step.color} />
        </View>

        <Text style={[styles.title, { color: theme.colors.text }]}>{step.title}</Text>
        <Text style={[styles.subtitle, { color: step.color }]}>{step.subtitle}</Text>
        <Text style={[styles.description, { color: theme.colors.text + '90' }]}>{step.description}</Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.indicatorRow}>
          {ONBOARDING_STEPS.map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.dot,
                {
                  backgroundColor: idx === currentStep ? theme.colors.primary : theme.colors.border,
                  width: idx === currentStep ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[styles.nextBtn, { backgroundColor: theme.colors.primary }]}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <Text style={styles.nextBtnText}>{isLastStep ? 'Get Started' : 'Continue'}</Text>
          <Ionicons name={isLastStep ? 'checkmark' : 'arrow-forward'} size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
  badgeText: { fontSize: 12, fontWeight: '700' },
  skipBtn: { padding: 8 },
  skipText: { fontSize: 14, fontWeight: '600' },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 14, fontWeight: '600', textAlign: 'center', marginBottom: 16 },
  description: { fontSize: 14, lineHeight: 22, textAlign: 'center' },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    gap: 20,
  },
  indicatorRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  nextBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  nextBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
