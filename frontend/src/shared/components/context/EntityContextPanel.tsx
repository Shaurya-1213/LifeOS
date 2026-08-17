import React from 'react';
import { View, StyleSheet } from 'react-native';
import { EntityConnectionsSection } from '../graph/EntityConnectionsSection';
import { EntityTimelineSection } from '../timeline/EntityTimelineSection';
import { EntityInsightsSection } from '../intelligence/EntityInsightsSection';

interface Props {
  entityId: string;
  entityType?: string;
  domain?: string;
}

export function EntityContextPanel({ entityId, entityType, domain }: Props) {
  return (
    <View style={styles.container}>
      <EntityConnectionsSection entityId={entityId} />
      <EntityTimelineSection entityId={entityId} entityType={entityType} />
      <EntityInsightsSection domain={domain} entityId={entityId} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    gap: 4,
  },
});
