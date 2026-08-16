import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useTimeline } from '../../timeline/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { NavigationResolver } from '../../search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';

export function TimelineWidget() {
  const { theme } = useAppTheme();
  const { data, isLoading, error } = useTimeline();
  const navigation = useNavigation<any>();

  if (isLoading) {
    return <Text style={{ color: theme.colors.text }}>Loading Timeline...</Text>;
  }

  if (error) {
    return <Text style={{ color: theme.colors.danger }}>Failed to load timeline.</Text>;
  }

  if (!data || data.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.colors.card }]}>
        <Text style={{ color: theme.colors.text + '80' }}>No timeline events today.</Text>
      </View>
    );
  }

  return (
    <View>
      {data.slice(0, 3).map((evt: any) => (
        <TouchableOpacity 
          key={evt.id} 
          style={[styles.timelineWidget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => {
            if (evt.metadata?.navigation) {
              NavigationResolver.navigate(navigation, evt.metadata.navigation);
            }
          }}
        >
          <View style={[styles.timelineStem, { backgroundColor: theme.colors.primary }]} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{evt.title}</Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>{evt.type} • {new Date(evt.date).toLocaleString()}</Text>
          </View>
          {evt.importance === 'High' && <Ionicons name="alert-circle" size={16} color={theme.colors.danger} />}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  timelineWidget: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  timelineStem: { width: 8, height: 8, borderRadius: 4 },
  emptyContainer: { padding: 16, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }
});
