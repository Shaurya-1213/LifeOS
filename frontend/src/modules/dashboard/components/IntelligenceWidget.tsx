import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useIntelligenceDashboard } from '../../intelligence/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function IntelligenceWidget() {
  const { theme } = useAppTheme();
  const { data, isLoading, error } = useIntelligenceDashboard();
  const navigation = useNavigation<any>();

  if (isLoading) {
    return <Text style={{ color: theme.colors.text }}>Loading Intelligence...</Text>;
  }

  if (error) {
    return <Text style={{ color: theme.colors.danger }}>Failed to load intelligence data.</Text>;
  }

  const hasItems = (data?.insights?.length || 0) > 0 || (data?.recommendations?.length || 0) > 0;

  if (!hasItems) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.colors.card }]}>
        <Text style={{ color: theme.colors.text + '80' }}>You're all caught up! No active insights.</Text>
      </View>
    );
  }

  return (
    <View>
      {data?.insights?.slice(0, 2).map((insight: any) => (
        <View key={insight.id} style={[styles.widget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Ionicons name="bulb-outline" size={20} color={theme.colors.primary} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{insight.title}</Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>{insight.description}</Text>
          </View>
        </View>
      ))}
      {data?.recommendations?.slice(0, 2).map((rec: any) => (
        <View key={rec.id} style={[styles.widget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Ionicons name="star-outline" size={20} color={theme.colors.primary} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{rec.title}</Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>{rec.description}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  widget: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  emptyContainer: { padding: 16, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }
});
