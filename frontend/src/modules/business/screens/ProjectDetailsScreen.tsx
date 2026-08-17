import React from 'react';
import { View, Alert, Text, StyleSheet } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useProject, useDeleteProject } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { EntityContextPanel } from '@/shared/components/context/EntityContextPanel';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function ProjectDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const { data: project, isLoading, error, refetch } = useProject(id);
  const deleteMutation = useDeleteProject();

  const handleDelete = () => {
    Alert.alert('Delete Project', 'Are you sure you want to delete this project?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteMutation.mutateAsync(id);
            navigation.goBack();
          } catch (e) {
            Alert.alert('Error', 'Failed to delete project');
          }
        },
      },
    ]);
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {project && (
          <View>
            <EntityHeader
              title={project.name}
              subtitle={[project.status, project.priority].filter(Boolean).join(' · ')}
              onEdit={() => navigation.navigate('AddEditProject', { id: project._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />

            <EntityField label="Status" value={project.status} readonly />
            <EntityField label="Priority" value={project.priority} readonly />
            <EntityField label="Budget" value={project.budget ? `$${project.budget}` : ''} readonly />
            <EntityField label="Actual Cost" value={project.actualCost ? `$${project.actualCost}` : ''} readonly />
            <EntityField
              label="Start Date"
              value={project.startDate ? new Date(project.startDate).toLocaleDateString() : ''}
              readonly
            />
            <EntityField
              label="Target Completion Date"
              value={project.targetDate ? new Date(project.targetDate).toLocaleDateString() : ''}
              readonly
            />
            {project.completedDate && (
              <EntityField
                label="Completed Date"
                value={new Date(project.completedDate).toLocaleDateString()}
                readonly
              />
            )}
            <EntityField label="Favorite" value={project.favorite ? 'Yes' : 'No'} readonly />
            <EntityField label="Description" value={project.description || ''} readonly />
            <EntityField label="Notes" value={project.notes || ''} readonly />

            {project.aiMetadata && project.aiMetadata.summary && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>AI Project Insights</Text>
                <EntityField label="Summary" value={project.aiMetadata.summary} readonly />
                {project.aiMetadata.riskLevel && (
                  <EntityField label="Risk Level" value={project.aiMetadata.riskLevel} readonly />
                )}
              </View>
            )}

            <EntityContextPanel entityId={project._id} entityType="Business" />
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
