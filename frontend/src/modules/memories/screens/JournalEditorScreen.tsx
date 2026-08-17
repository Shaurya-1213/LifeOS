import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useCreateJournal } from '../api/hooks';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function JournalEditorScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const createMutation = useCreateJournal();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = async () => {
    await createMutation.mutateAsync({
      title,
      content,
      date: new Date().toISOString(),
      favorite: false,
      tags: tags ? tags.split(',').map(s => s.trim()) : [],
    });
    navigation.goBack();
  };

  return (
    <RootLayout scrollable>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>New Journal Entry</Text>
      </View>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending}
        submitLabel="Publish Entry"
      >
        <EntityField label="Entry Title" value={title} onChangeText={setTitle} />
        <EntityField label="Journal Content" value={content} onChangeText={setContent} />
        <EntityField label="Tags (comma-separated)" value={tags} onChangeText={setTags} />
      </EntityForm>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 16, paddingHorizontal: 4 },
  title: { fontSize: 24, fontWeight: 'bold' }
});
