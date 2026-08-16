import React from 'react';
import { ScrollView, View, Text, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useInsights, useRecommendations, useIntelligenceRefresh, useDismissInsight } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';

export function IntelligenceScreen() {
  const { theme } = useAppTheme();
  const { data: insightsData, isLoading: isInsightsLoading } = useInsights();
  const { data: recData, isLoading: isRecLoading } = useRecommendations();
  const refreshMutation = useIntelligenceRefresh();
  const dismissMutation = useDismissInsight();

  const onRefresh = async () => {
    await refreshMutation.mutateAsync();
  };

  const handleDismiss = async (id: string) => {
    await dismissMutation.mutateAsync(id);
  };

  const isLoading = isInsightsLoading || isRecLoading;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView 
        refreshControl={
          <RefreshControl refreshing={refreshMutation.isPending} onRefresh={onRefresh} tintColor={theme.colors.primary} />
        }
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.text }]}>Intelligence Hub</Text>
          <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>Your personal AI insights and recommendations</Text>
        </View>

        <View style={styles.content}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Top Recommendations</Text>
          {isLoading ? (
            <Text style={{ color: theme.colors.text }}>Loading...</Text>
          ) : (
            recData?.data?.map((rec: any) => (
              <View key={rec.id} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <View style={styles.cardHeader}>
                  <Ionicons name="star" size={24} color={theme.colors.primary} />
                  <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{rec.title}</Text>
                  <TouchableOpacity onPress={() => handleDismiss(rec._id || rec.id)}>
                    <Ionicons name="close" size={20} color={theme.colors.text + '80'} />
                  </TouchableOpacity>
                </View>
                <Text style={{ color: theme.colors.text + 'CC', marginTop: 8 }}>{rec.description}</Text>
                <Text style={{ color: theme.colors.text + '80', fontSize: 12, marginTop: 12 }}>Priority: {rec.priority} • Source: {rec.sourceDomain}</Text>
              </View>
            ))
          )}

          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Recent Insights</Text>
          {isLoading ? (
            <Text style={{ color: theme.colors.text }}>Loading...</Text>
          ) : (
            insightsData?.data?.map((insight: any) => (
              <View key={insight.id} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                <View style={styles.cardHeader}>
                  <Ionicons name="bulb" size={24} color={theme.colors.primary} />
                  <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{insight.title}</Text>
                  <TouchableOpacity onPress={() => handleDismiss(insight._id || insight.id)}>
                    <Ionicons name="close" size={20} color={theme.colors.text + '80'} />
                  </TouchableOpacity>
                </View>
                <Text style={{ color: theme.colors.text + 'CC', marginTop: 8 }}>{insight.description}</Text>
                <Text style={{ color: theme.colors.text + '80', fontSize: 12, marginTop: 12 }}>Severity: {insight.severity} • Source: {insight.sourceDomain}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 24, paddingTop: 60, paddingBottom: 16 },
  title: { fontSize: 32, fontWeight: 'bold' },
  subtitle: { fontSize: 16, marginTop: 8 },
  content: { padding: 16 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 16, marginTop: 8 },
  card: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginLeft: 12, flex: 1 },
});
