import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useCreateWorkspace } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { HapticService } from '@/core/feedback/HapticService';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useNavigation } from '@react-navigation/native';

export function WorkspaceCreateScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation();
  const createMutation = useCreateWorkspace();
  const { switchWorkspace, addWorkspace, fetchWorkspaces } = useActiveWorkspaceStore();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('Shared');

  const canSubmit = name.trim().length > 0 && !createMutation.isPending;

  const handleCreate = async () => {
    if (!canSubmit) return;

    HapticService.selection();

    try {
      const result = await createMutation.mutateAsync({
        name: name.trim(),
        description: description.trim() || undefined,
        type,
      });

      if (result?.success && result?.data) {
        // Add to local workspace list and switch
        addWorkspace({
          id: result.data.id,
          name: result.data.name,
          type: result.data.type,
          description: result.data.description,
          isDefault: false,
          role: result.data.role,
        });

        await switchWorkspace(result.data.id);
        await fetchWorkspaces();

        HapticService.success();
        useToastStore.getState().showToast(`Created "${result.data.name}"`, 'success');
        navigation.goBack();
      }
    } catch (err: any) {
      HapticService.error();
      useToastStore.getState().showToast(err?.message || 'Failed to create workspace', 'error');
    }
  };

  const typeOptions = ['Shared', 'Team', 'Business', 'Project'];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Create Workspace</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '70' }]}>
          Organize your life into separate spaces for personal, business, or shared projects.
        </Text>

        <View style={styles.field}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Name *</Text>
          <TextInput
            style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.border, backgroundColor: theme.colors.card }]}
            value={name}
            onChangeText={setName}
            placeholder="My Workspace"
            placeholderTextColor={theme.colors.text + '40'}
            maxLength={100}
            autoFocus
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea, { color: theme.colors.text, borderColor: theme.colors.border, backgroundColor: theme.colors.card }]}
            value={description}
            onChangeText={setDescription}
            placeholder="What is this workspace for?"
            placeholderTextColor={theme.colors.text + '40'}
            maxLength={500}
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Type</Text>
          <View style={styles.typeRow}>
            {typeOptions.map((t) => (
              <TouchableOpacity
                key={t}
                style={[
                  styles.typeChip,
                  {
                    backgroundColor: type === t ? theme.colors.primary + '20' : theme.colors.card,
                    borderColor: type === t ? theme.colors.primary : theme.colors.border,
                  },
                ]}
                onPress={() => setType(t)}
              >
                <Text style={{ color: type === t ? theme.colors.primary : theme.colors.text, fontWeight: type === t ? '700' : '500', fontSize: 13 }}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.createButton, { backgroundColor: canSubmit ? theme.colors.primary : theme.colors.border }]}
          onPress={handleCreate}
          disabled={!canSubmit}
        >
          {createMutation.isPending ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            <>
              <Ionicons name="add-circle-outline" size={20} color="white" />
              <Text style={styles.createButtonText}>Create Workspace</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 14, marginBottom: 24, lineHeight: 20 },
  field: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 15 },
  textArea: { minHeight: 80, textAlignVertical: 'top' },
  typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  typeChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, borderWidth: 1 },
  createButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 14, borderRadius: 12, marginTop: 12 },
  createButtonText: { color: 'white', fontWeight: 'bold', fontSize: 15 },
});
