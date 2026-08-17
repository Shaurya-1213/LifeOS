import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useGraphContext } from '@/modules/graph/api/hooks';
import { GraphConnectionList } from './GraphConnectionList';
import { GraphConnectionItem } from './GraphConnectionCard';

interface Props {
  entityId: string;
  title?: string;
}

export function EntityConnectionsSection({ entityId, title = 'Connected Entities' }: Props) {
  const { theme } = useAppTheme();
  const { data: context, isLoading, isError } = useGraphContext(entityId, false);

  const connections: GraphConnectionItem[] = React.useMemo(() => {
    if (!context) return [];
    const direct = context.directRelationships || context.relationships || [];
    return direct.map((rel: any, idx: number) => ({
      id: rel.targetId || rel.id || String(idx),
      name: rel.targetName || rel.name || rel.targetType || 'Connected Entity',
      type: rel.targetType || rel.type || 'Domain Object',
      relationship: rel.predicate || rel.relationshipType || 'relates to',
      navigation: rel.navigationMetadata || rel.navigation,
    }));
  }, [context]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color={theme.colors.primary} />
      </View>
    );
  }

  if (isError || connections.length === 0) {
    return null; // Gracefully hide when no connections exist
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{title}</Text>
      <GraphConnectionList connections={connections} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 16 },
  loadingContainer: { padding: 12, alignItems: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
});
