import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useMediaItem, useCreateMediaItem, useUpdateMediaItem } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { MediaType, MediaStatus } from '../types';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function MediaFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const showToast = useToastStore((s) => s.showToast);

  const { data: media } = useMediaItem(id);
  const createMutation = useCreateMediaItem();
  const updateMutation = useUpdateMediaItem();

  const [title, setTitle] = useState('');
  const [mediaType, setMediaType] = useState<MediaType>(MediaType.Movie);
  const [status, setStatus] = useState<MediaStatus>(MediaStatus.Planned);
  const [language, setLanguage] = useState('');
  const [releaseYear, setReleaseYear] = useState('');
  const [rating, setRating] = useState('');
  const [favorite, setFavorite] = useState(false);
  const [studio, setStudio] = useState('');
  const [episodes, setEpisodes] = useState('');
  const [chapters, setChapters] = useState('');
  const [duration, setDuration] = useState('');
  const [tags, setTags] = useState('');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    title: '',
    mediaType: MediaType.Movie,
    status: MediaStatus.Planned,
    notes: '',
  });

  const isDirty =
    title.trim() !== initialValuesRef.current.title ||
    mediaType !== initialValuesRef.current.mediaType ||
    status !== initialValuesRef.current.status ||
    notes.trim() !== initialValuesRef.current.notes;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (media) {
      setTitle(media.title || '');
      setMediaType(media.mediaType || MediaType.Movie);
      setStatus(media.status || MediaStatus.Planned);
      setLanguage(media.language || '');
      setReleaseYear(media.releaseYear?.toString() || '');
      setRating(media.rating?.toString() || '');
      setFavorite(media.favorite || false);
      setStudio(media.studio || '');
      setEpisodes(media.episodes?.toString() || '');
      setChapters(media.chapters?.toString() || '');
      setDuration(media.duration?.toString() || '');
      setTags((media.tags || []).join(', '));
      setNotes(media.notes || '');
      initialValuesRef.current = {
        title: media.title || '',
        mediaType: media.mediaType || MediaType.Movie,
        status: media.status || MediaStatus.Planned,
        notes: media.notes || '',
      };
    }
  }, [media]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setValidationError('Title is required and cannot be empty');
      showToast('Title is required', 'warning');
      return;
    }

    if (releaseYear && (isNaN(parseInt(releaseYear, 10)) || parseInt(releaseYear, 10) < 1800 || parseInt(releaseYear, 10) > 2100)) {
      setValidationError('Release year must be a valid 4-digit year');
      showToast('Invalid release year', 'warning');
      return;
    }

    if (rating && (isNaN(parseFloat(rating)) || parseFloat(rating) < 0 || parseFloat(rating) > 10)) {
      setValidationError('Rating must be a number between 0 and 10');
      showToast('Rating must be between 0 and 10', 'warning');
      return;
    }

    setValidationError('');

    const payload: any = {
      title: title.trim(),
      mediaType,
      status,
      favorite,
    };
    if (language.trim()) payload.language = language.trim();
    if (releaseYear) payload.releaseYear = parseInt(releaseYear, 10);
    if (rating) payload.rating = parseFloat(rating);
    if (studio.trim()) payload.studio = studio.trim();
    if (episodes) payload.episodes = parseInt(episodes, 10);
    if (chapters) payload.chapters = parseInt(chapters, 10);
    if (duration) payload.duration = parseFloat(duration);
    if (tags.trim()) payload.tags = tags.split(',').map(t => t.trim()).filter(Boolean);
    if (notes.trim()) payload.notes = notes.trim();

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Media item updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Media item added successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save media';
      setValidationError(msg);
      showToast(msg, 'error');
    }
  };

  const formError = validationError || (createMutation.error as any)?.message || (updateMutation.error as any)?.message;

  const MediaTypeOptions = Object.values(MediaType);
  const StatusOptions = Object.values(MediaStatus);

  return (
    <RootLayout scrollable={false}>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={formError}
        submitLabel={isEditing ? 'Save Changes' : 'Add Media'}
      >
        <EntityField
          label="Title *"
          value={title}
          onChangeText={setTitle}
          placeholder="Movie, book, game..."
          editable={!isSubmitting}
        />

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Media Type *</Text>
          <View style={styles.chipsRow}>
            {MediaTypeOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[styles.chip, { borderColor: theme.colors.border }, mediaType === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }]}
                onPress={() => setMediaType(opt)}
              >
                <Text style={{ color: mediaType === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Status</Text>
          <View style={styles.chipsRow}>
            {StatusOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[styles.chip, { borderColor: theme.colors.border }, status === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }]}
                onPress={() => setStatus(opt)}
              >
                <Text style={{ color: status === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <EntityField
          label="Language"
          value={language}
          onChangeText={setLanguage}
          placeholder="English, Hindi..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Release Year"
          value={releaseYear}
          onChangeText={setReleaseYear}
          placeholder="2024"
          keyboardType="numeric"
          editable={!isSubmitting}
        />
        <EntityField
          label="Rating (0-10)"
          value={rating}
          onChangeText={setRating}
          placeholder="0"
          keyboardType="numeric"
          editable={!isSubmitting}
        />
        <EntityField
          label="Studio"
          value={studio}
          onChangeText={setStudio}
          placeholder="Studio name..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Episodes"
          value={episodes}
          onChangeText={setEpisodes}
          placeholder="0"
          keyboardType="numeric"
          editable={!isSubmitting}
        />
        <EntityField
          label="Chapters"
          value={chapters}
          onChangeText={setChapters}
          placeholder="0"
          keyboardType="numeric"
          editable={!isSubmitting}
        />
        <EntityField
          label="Duration (minutes)"
          value={duration}
          onChangeText={setDuration}
          placeholder="0"
          keyboardType="numeric"
          editable={!isSubmitting}
        />

        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Favorite</Text>
          <Switch value={favorite} onValueChange={setFavorite} disabled={isSubmitting} />
        </View>

        <EntityField
          label="Tags (comma-separated)"
          value={tags}
          onChangeText={setTags}
          placeholder="Sci-Fi, Thriller..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Your thoughts..."
          multiline
          editable={!isSubmitting}
        />
      </EntityForm>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  pickerSection: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: 'bold', marginBottom: 8, opacity: 0.8 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, borderWidth: 1, marginRight: 8, marginBottom: 8 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  switchLabel: { fontSize: 14, fontWeight: 'bold', opacity: 0.8 },
});
