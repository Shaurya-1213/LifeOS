import React, { useEffect, useRef } from 'react';
import { Text, StyleSheet, Animated, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { create } from 'zustand';

export type ToastType = 'success' | 'warning' | 'error' | 'info';

interface ToastState {
  isVisible: boolean;
  message: string;
  type: ToastType;
  showToast: (message: string, type?: ToastType) => void;
  hideToast: () => void;
}

export const useToastStore = create<ToastState>((set) => ({
  isVisible: false,
  message: '',
  type: 'info',
  showToast: (message: string, type: ToastType = 'info') =>
    set({ isVisible: true, message, type }),
  hideToast: () => set({ isVisible: false, message: '' }),
}));

export function FeedbackToast() {
  const { isVisible, message, type, hideToast } = useToastStore();
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isVisible) {
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.delay(2600),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        hideToast();
      });
    }
  }, [isVisible, opacity, hideToast]);

  if (!isVisible) {
    return null;
  }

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
    <Animated.View
      style={[
        styles.container,
        {
          opacity,
          backgroundColor: bg,
          pointerEvents: 'none' as any,
          ...Platform.select({
            web: {
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
            } as any,
            default: {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 8,
            },
          }),
        },
      ]}
    >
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
    gap: 10,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
});
