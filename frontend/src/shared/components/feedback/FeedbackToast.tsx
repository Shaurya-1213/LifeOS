import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { create } from 'zustand';
import { Ionicons } from '@expo/vector-icons';
import { HapticService } from '../../../core/feedback/HapticService';
import { AudioFeedbackService } from '../../../core/feedback/AudioFeedbackService';

export type ToastType = 'success' | 'warning' | 'error' | 'info';

interface ToastState {
  visible: boolean;
  message: string;
  type: ToastType;
  showToast: (message: string, type?: ToastType) => void;
  hideToast: () => void;
}

export const useToastStore = create<ToastState>((set) => ({
  visible: false,
  message: '',
  type: 'info',
  showToast: (message, type = 'info') => {
    set({ visible: true, message, type });

    switch (type) {
      case 'success':
        HapticService.success();
        AudioFeedbackService.success();
        break;
      case 'warning':
        HapticService.warning();
        AudioFeedbackService.warning();
        break;
      case 'error':
        HapticService.error();
        AudioFeedbackService.error();
        break;
      case 'info':
      default:
        HapticService.selection();
        break;
    }
  },
  hideToast: () => set({ visible: false, message: '' }),
}));

export function FeedbackToast() {
  const { visible, message, type, hideToast } = useToastStore();
  const opacity = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();

      const timer = setTimeout(() => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }).start(() => hideToast());
      }, 3500);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!visible) return null;

  const getStyle = () => {
    switch (type) {
      case 'success':
        return { bg: '#10B981', icon: 'checkmark-circle' as const };
      case 'warning':
        return { bg: '#F59E0B', icon: 'warning' as const };
      case 'error':
        return { bg: '#EF4444', icon: 'alert-circle' as const };
      case 'info':
      default:
        return { bg: '#3B82F6', icon: 'information-circle' as const };
    }
  };

  const { bg, icon } = getStyle();

  return (
    <Animated.View style={[styles.container, { opacity, backgroundColor: bg }]}>
      <Ionicons name={icon} size={20} color="#FFFFFF" />
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    zIndex: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    gap: 10,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
});
