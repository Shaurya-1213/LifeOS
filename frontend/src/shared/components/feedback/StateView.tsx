import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';

export type ViewState = 'loading' | 'success' | 'empty' | 'error' | 'offline';

export interface StateViewProps {
  state: ViewState;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  children?: React.ReactNode;
}

export const StateView: React.FC<StateViewProps> = ({
  state,
  title,
  description,
  actionLabel,
  onAction,
  children
}) => {
  if (state === 'success') {
    return <>{children}</>;
  }

  if (state === 'loading') {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>{title || 'Loading LifeOS...'}</Text>
      </View>
    );
  }

  if (state === 'empty') {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.iconText}>📂</Text>
        <Text style={styles.titleText}>{title || 'Nothing here yet'}</Text>
        <Text style={styles.descText}>
          {description || 'Get started by creating your first item.'}
        </Text>
        {actionLabel && onAction && (
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={onAction}
            accessibilityRole="button"
            accessibilityLabel={actionLabel}
          >
            <Text style={styles.actionBtnText}>{actionLabel}</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  if (state === 'error') {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.iconText}>⚠️</Text>
        <Text style={styles.titleText}>{title || 'Something went wrong'}</Text>
        <Text style={styles.descText}>
          {description || 'An unexpected error occurred. Your changes were safely preserved.'}
        </Text>
        {onAction && (
          <TouchableOpacity
            style={[styles.actionBtn, styles.retryBtn]}
            onPress={onAction}
            accessibilityRole="button"
            accessibilityLabel={actionLabel || 'Retry Action'}
          >
            <Text style={styles.actionBtnText}>{actionLabel || 'Try Again'}</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  if (state === 'offline') {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.iconText}>📡</Text>
        <Text style={styles.titleText}>{title || 'Offline Mode'}</Text>
        <Text style={styles.descText}>
          {description || 'You are currently offline. Local actions are safely queued for sync.'}
        </Text>
        {actionLabel && onAction && (
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={onAction}
            accessibilityRole="button"
          >
            <Text style={styles.actionBtnText}>{actionLabel}</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  return <>{children}</>;
};

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 280,
  },
  iconText: {
    fontSize: 48,
    marginBottom: 16,
  },
  loadingText: {
    marginTop: 16,
    color: '#94A3B8',
    fontSize: 15,
    fontWeight: '500',
  },
  titleText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 8,
    textAlign: 'center',
  },
  descText: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    maxWidth: 320,
    lineHeight: 20,
    marginBottom: 20,
  },
  actionBtn: {
    minHeight: 44,
    minWidth: 140,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#3B82F6',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  retryBtn: {
    backgroundColor: '#0284C7',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
