import React from 'react';
import { View, Alert, Text, StyleSheet } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useMediaItem, useDeleteMediaItem } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { EntityContextPanel } from '@/shared/components/context/EntityContextPanel';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';

import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function MediaDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const { data: media, isLoading, error, refetch } = useMediaItem(id);
  const deleteMutation = useDeleteMediaItem();
  const showToast = useToastStore((s) => s.showToast);

  const handleDelete = () => {
    Alert.alert('Delete Media', 'Are you sure you want to delete this media item?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          await deleteMutation.mutateAsync(id);
          showToast('Media item deleted successfully', 'success');
          navigation.goBack();
        } catch (e: any) {
          const msg = e?.response?.data?.message || 'Failed to delete media item';
          showToast(msg, 'error');
        }
      }}
    ]);
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {media && (
          <View>
            <EntityHeader
              title={media.title}
              subtitle={[media.mediaType, media.status].filter(Boolean).join(' · ')}
              onEdit={() => navigation.navigate('AddEditMedia', { id: media._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />

            <EntityField label="Media Type" value={media.mediaType} readonly />
            <EntityField label="Status" value={media.status} readonly />
            <EntityField label="Language" value={media.language || ''} readonly />
            <EntityField label="Release Year" value={media.releaseYear?.toString() || ''} readonly />
            <EntityField label="Rating" value={media.rating?.toString() || ''} readonly />
            <EntityField label="Favorite" value={media.favorite ? 'Yes' : 'No'} readonly />
            <EntityField label="Studio" value={media.studio || ''} readonly />
            <EntityField label="Episodes" value={media.episodes?.toString() || ''} readonly />
            <EntityField label="Chapters" value={media.chapters?.toString() || ''} readonly />
            <EntityField label="Duration" value={media.duration ? `${media.duration} mins` : ''} readonly />
            <EntityField label="Rewatch Count" value={media.rewatchCount?.toString() || '0'} readonly />

            {media.startedDate && (
              <EntityField label="Started" value={new Date(media.startedDate).toLocaleDateString()} readonly />
            )}
            {media.completedDate && (
              <EntityField label="Completed" value={new Date(media.completedDate).toLocaleDateString()} readonly />
            )}

            {media.progress && media.progress.total > 0 && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Progress</Text>
                <EntityField label="Current" value={media.progress.current.toString()} readonly />
                <EntityField label="Total" value={media.progress.total.toString()} readonly />
                <EntityField label="Percentage" value={`${media.progress.percentage}%`} readonly />
                {media.progress.lastUpdated && (
                  <EntityField label="Last Updated" value={new Date(media.progress.lastUpdated).toLocaleDateString()} readonly />
                )}
              </View>
            )}

            {media.creator && media.creator.length > 0 && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Creators</Text>
                {media.creator.map((c, i) => (
                  <View key={i} style={[styles.creatorCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.creatorName, { color: theme.colors.text }]}>{c.name}</Text>
                    {c.role && <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>{c.role}</Text>}
                    {c.country && <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>{c.country}</Text>}
                  </View>
                ))}
              </View>
            )}

            {media.personalReview && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Personal Review</Text>
                <EntityField label="Rating" value={media.personalReview.rating?.toString() || ''} readonly />
                <EntityField label="Review" value={media.personalReview.review || ''} readonly />
                <EntityField label="Favorite Moment" value={media.personalReview.favoriteMoment || ''} readonly />
                <EntityField label="Would Recommend" value={media.personalReview.wouldRecommend ? 'Yes' : 'No'} readonly />
                <EntityField label="Rewatch" value={media.personalReview.rewatch ? 'Yes' : 'No'} readonly />
              </View>
            )}

            {media.tags && media.tags.length > 0 && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Tags</Text>
                <View style={styles.tagsRow}>
                  {media.tags.map((tag, i) => (
                    <View key={i} style={[styles.tag, { backgroundColor: theme.colors.primary + '20' }]}>
                      <Text style={{ color: theme.colors.primary, fontSize: 12 }}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            <EntityField label="Notes" value={media.notes || ''} readonly />

            {media.aiMetadata?.summary && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>AI Insights</Text>
                <EntityField label="Summary" value={media.aiMetadata.summary} readonly />
                {media.aiMetadata.themes && media.aiMetadata.themes.length > 0 && (
                  <EntityField label="Themes" value={media.aiMetadata.themes.join(', ')} readonly />
                )}
                {media.aiMetadata.mood && (
                  <EntityField label="Mood" value={media.aiMetadata.mood} readonly />
                )}
                {media.aiMetadata.recommendationReason && (
                  <EntityField label="Recommendation Reason" value={media.aiMetadata.recommendationReason} readonly />
                )}
              </View>
            )}

            <EntityContextPanel entityId={media._id} entityType="Entertainment" />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  creatorCard: { padding: 12, borderRadius: 8, borderWidth: 1, marginBottom: 8 },
  creatorName: { fontSize: 14, fontWeight: 'bold' },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, marginRight: 8, marginBottom: 8 },
});
