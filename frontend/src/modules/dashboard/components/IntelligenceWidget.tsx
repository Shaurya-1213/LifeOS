import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useIntelligenceDashboard } from '../../intelligence/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NavigationResolver } from '../../search/navigation/NavigationResolver';

export function IntelligenceWidget() {
  const { theme } = useAppTheme();
  const { data, isLoading, error } = useIntelligenceDashboard();
  const navigation = useNavigation<any>();

  if (isLoading) {
    return (
      <View style={[styles.loadingBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={{ color: theme.colors.text + '80' }}>Analyzing insights & patterns...</Text>
      </View>
    );
  }

  if (error) {
    return null;
  }

  const insights = Array.isArray(data?.insights) ? data.insights : [];
  const recommendations = Array.isArray(data?.recommendations) ? data.recommendations : [];

  if (insights.length === 0 && recommendations.length === 0) {
    return (
      <TouchableOpacity 
        style={[styles.emptyContainer, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        onPress={() => navigation.navigate('Intelligence')}
      >
        <Ionicons name="sparkles" size={18} color={theme.colors.primary} />
        <Text style={{ color: theme.colors.text + '80', marginLeft: 10, fontSize: 13 }}>You're all caught up! No active recommendations.</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View>
      {insights.slice(0, 2).map((insight: any) => (
        <TouchableOpacity
          key={insight.id || insight._id}
          style={[styles.widget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => {
            if (insight.entityId && insight.entityType) {
              NavigationResolver.navigate(navigation, { entityType: insight.entityType, entityId: insight.entityId });
            } else {
              navigation.navigate('Intelligence');
            }
          }}
        >
          <View style={[styles.iconContainer, { backgroundColor: '#F59E0B20' }]}>
            <Ionicons name="bulb" size={20} color="#F59E0B" />
          </View>
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: '600' }} numberOfLines={1}>
              {insight.title}
            </Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 12, marginTop: 2 }} numberOfLines={2}>
              {insight.description}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={theme.colors.text + '60'} />
        </TouchableOpacity>
      ))}
      {recommendations.slice(0, 1).map((rec: any) => (
        <TouchableOpacity
          key={rec.id || rec._id}
          style={[styles.widget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => navigation.navigate('Intelligence')}
        >
          <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
            <Ionicons name="star" size={20} color={theme.colors.primary} />
          </View>
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: '600' }} numberOfLines={1}>
              {rec.title}
            </Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 12, marginTop: 2 }} numberOfLines={2}>
              {rec.description}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={theme.colors.text + '60'} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  widget: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  loadingBox: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12, alignItems: 'center' },
  iconContainer: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  emptyContainer: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 }
});
