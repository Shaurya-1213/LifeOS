import { Platform } from 'react-native';
import { useFeedbackPreferenceStore } from './FeedbackPreferenceStore';

export class HapticService {
  private static trigger(pattern: number | number[], isCritical = false) {
    const { hapticsEnabled, criticalAlertsOverride } = useFeedbackPreferenceStore.getState();
    if (!hapticsEnabled && !(isCritical && criticalAlertsOverride)) {
      return;
    }

    try {
      if (Platform.OS === 'web' && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(pattern);
      } else {
        // Dynamic hook for native expo-haptics when present
        try {
          const Haptics = require('expo-haptics');
          if (Haptics) {
            if (Array.isArray(pattern)) {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            } else {
              Haptics.selectionAsync();
            }
          }
        } catch {
          // Graceful no-op when native module is unavailable
        }
      }
    } catch {
      // Ignore vibration errors
    }
  }

  static selection() {
    this.trigger(10);
  }

  static success() {
    this.trigger([15, 30, 15]);
  }

  static warning() {
    this.trigger([40, 40, 40]);
  }

  static error() {
    this.trigger([60, 50, 60]);
  }

  static notification() {
    this.trigger([20, 30, 20]);
  }

  static syncComplete() {
    this.trigger([15, 25, 15]);
  }

  static conflict() {
    this.trigger([50, 50, 50], true);
  }

  static importantAlert() {
    this.trigger([70, 40, 70, 40, 70], true);
  }
}
