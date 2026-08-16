import React from 'react';
import { View, Alert, Text, StyleSheet } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useIdea, useDeleteIdea } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function IdeaDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const { data: idea, isLoading, error, refetch } = useIdea(id);
  const deleteMutation = useDeleteIdea();

  const handleDelete = () => {
    Alert.alert('Delete Idea', 'Are you sure you want to delete this business idea?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteMutation.mutateAsync(id);
            navigation.goBack();
          } catch (e) {
            Alert.alert('Error', 'Failed to delete idea');
          }
        },
      },
    ]);
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {idea && (
          <View>
            <EntityHeader
              title={idea.title}
              subtitle={[idea.stage, idea.category].filter(Boolean).join(' · ')}
              onEdit={() => navigation.navigate('AddEditIdea', { id: idea._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />

            <EntityField label="Stage" value={idea.stage} readonly />
            <EntityField label="Category" value={idea.category || ''} readonly />
            <EntityField label="Priority" value={idea.priority} readonly />
            <EntityField label="Target Audience" value={idea.targetAudience || ''} readonly />
            <EntityField label="Market Size" value={idea.marketSize || ''} readonly />
            <EntityField label="Unique Selling Proposition (USP)" value={idea.USP || ''} readonly />
            <EntityField
              label="Estimated Revenue"
              value={idea.estimatedRevenue ? `$${idea.estimatedRevenue}` : ''}
              readonly
            />
            <EntityField
              label="Estimated Budget"
              value={idea.estimatedBudget ? `$${idea.estimatedBudget}` : ''}
              readonly
            />
            <EntityField label="Estimated Timeline" value={idea.estimatedTimeline || ''} readonly />
            <EntityField label="Favorite" value={idea.favorite ? 'Yes' : 'No'} readonly />
            <EntityField label="Problem Statement" value={idea.problemStatement || ''} readonly />
            <EntityField label="Solution" value={idea.solution || ''} readonly />
            <EntityField label="Description" value={idea.description} readonly />
            <EntityField label="Notes" value={idea.notes || ''} readonly />

            {idea.aiMetadata && (idea.aiMetadata.summary || idea.aiMetadata.feasibilityScore) && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>AI Idea Feasibility</Text>
                {idea.aiMetadata.summary && (
                  <EntityField label="Summary" value={idea.aiMetadata.summary} readonly />
                )}
                {idea.aiMetadata.feasibilityScore !== undefined && (
                  <EntityField label="Feasibility Score" value={`${idea.aiMetadata.feasibilityScore}/100`} readonly />
                )}
              </View>
            )}
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
});
