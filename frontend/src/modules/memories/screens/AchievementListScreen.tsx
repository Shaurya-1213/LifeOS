import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useAchievements } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IAchievement } from '../types';
import { useNavigation } from '@react-navigation/native';

export function AchievementListScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: achievements, isLoading, isError, refetch, isRefetching } = useAchievements();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Life Achievements</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {achievements?.length || 0} milestones celebrated
        </Text>
      </View>

      <EntityList
        data={achievements || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IAchievement) => item._id}
        emptyTitle="No Achievements Yet"
        emptySubtitle="Record your career, personal, financial, and wellness milestones."
        renderItem={(item: IAchievement) => (
          <EntityCard
            key={item._id}
            title={item.title}
            subtitle={item.description || `Achieved on ${new Date(item.date).toLocaleDateString()} • ${item.category}`}
            icon="trophy-outline"
            onPress={() => navigation.navigate('AchievementDetails', { id: item._id })}
          />
        )}
      />
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 16, paddingHorizontal: 4 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 4 }
});
