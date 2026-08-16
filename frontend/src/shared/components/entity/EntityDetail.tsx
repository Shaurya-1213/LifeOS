import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { EntityLoadingState, EntityErrorState } from './EntityStates';

interface EntityDetailProps {
  isLoading?: boolean;
  error?: any;
  onRetry?: () => void;
  children: React.ReactNode;
}

export function EntityDetail({ isLoading, error, onRetry, children }: EntityDetailProps) {
  if (isLoading) {
    return <EntityLoadingState />;
  }

  if (error) {
    return <EntityErrorState error={error} onRetry={onRetry} />;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 }
});
