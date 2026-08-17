import React from 'react';
import { View, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useAchievement } from '../api/hooks';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';

export function AchievementDetailsScreen({ route }: any) {
  const { id } = route.params || {};
  const { theme } = useAppTheme();
  const { data: achievement, isLoading, isError, refetch } = useAchievement(id);

  return (
    <RootLayout scrollable>
      <EntityDetail isLoading={isLoading} error={isError} onRetry={refetch}>
        {achievement && (
          <View style={styles.container}>
            <EntityHeader
              title={achievement.title}
              subtitle={achievement.category || 'Milestone'}
            />
            <EntityField label="Description" value={achievement.description || 'No description available.'} readonly />
            <EntityField label="Category" value={achievement.category || 'General'} readonly />
            <EntityField label="Date Achieved" value={achievement.date ? new Date(achievement.date).toLocaleDateString() : 'N/A'} readonly />
            <EntityField label="Importance" value={`${achievement.importance || 5}/10`} readonly />
            <EntityField label="Certificate / Proof" value={achievement.certificate || 'None uploaded'} readonly />
            <EntityField label="Related Project" value={achievement.relatedProject || 'None'} readonly />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, paddingBottom: 24 }
});
