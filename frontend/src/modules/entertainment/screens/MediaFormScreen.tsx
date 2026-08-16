import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useMediaItem, useCreateMediaItem, useUpdateMediaItem } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { MediaType, MediaStatus } from '../types';

export function MediaFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();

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
    }
  }, [media]);

  const handleSubmit = async () => {
    if (!title.trim()) return;

    const payload: any = {
      title: title.trim(),
      mediaType,
      status,
      favorite,
    };
    if (language) payload.language = language;
    if (releaseYear) payload.releaseYear = parseInt(releaseYear, 10);
    if (rating) payload.rating = parseFloat(rating);
    if (studio) payload.studio = studio;
    if (episodes) payload.episodes = parseInt(episodes, 10);
    if (chapters) payload.chapters = parseInt(chapters, 10);
    if (duration) payload.duration = parseFloat(duration);
    if (tags.trim()) payload.tags = tags.split(',').map(t => t.trim()).filter(Boolean);
    if (notes.trim()) payload.notes = notes.trim();

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
      } else {
        await createMutation.mutateAsync(payload);
      }
      navigation.goBack();
    } catch (e) {
      // Handled by EntityForm error display
    }
  };

  const MediaTypeOptions = Object.values(MediaType);
  const StatusOptions = Object.values(MediaStatus);

  return (
    <RootLayout scrollable={false}>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        error={createMutation.error || updateMutation.error}
        submitLabel={isEditing ? 'Save Changes' : 'Add Media'}
      >
        <EntityField label="Title *" value={title} onChangeText={setTitle} placeholder="Movie, book, game..." />

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Media Type *</Text>
          <View style={styles.chipsRow}>
            {MediaTypeOptions.map(opt => (
              <TouchableOpacity
                key={opt}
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
                style={[styles.chip, { borderColor: theme.colors.border }, status === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }]}
                onPress={() => setStatus(opt)}
              >
                <Text style={{ color: status === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <EntityField label="Language" value={language} onChangeText={setLanguage} placeholder="English, Hindi..." />
        <EntityField label="Release Year" value={releaseYear} onChangeText={setReleaseYear} placeholder="2024" keyboardType="numeric" />
        <EntityField label="Rating" value={rating} onChangeText={setRating} placeholder="0" keyboardType="numeric" />
        <EntityField label="Studio" value={studio} onChangeText={setStudio} placeholder="Studio name..." />
        <EntityField label="Episodes" value={episodes} onChangeText={setEpisodes} placeholder="0" keyboardType="numeric" />
        <EntityField label="Chapters" value={chapters} onChangeText={setChapters} placeholder="0" keyboardType="numeric" />
        <EntityField label="Duration (minutes)" value={duration} onChangeText={setDuration} placeholder="0" keyboardType="numeric" />

        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Favorite</Text>
          <Switch value={favorite} onValueChange={setFavorite} />
        </View>

        <EntityField label="Tags (comma-separated)" value={tags} onChangeText={setTags} placeholder="Sci-Fi, Thriller..." />
        <EntityField label="Notes" value={notes} onChangeText={setNotes} placeholder="Your thoughts..." multiline />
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
