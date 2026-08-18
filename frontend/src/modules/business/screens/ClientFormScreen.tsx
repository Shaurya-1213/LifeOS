import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useClient, useCreateClient, useUpdateClient } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { ClientType } from '../types';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function ClientFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const showToast = useToastStore((s) => s.showToast);

  const { data: client } = useClient(id);
  const createMutation = useCreateClient();
  const updateMutation = useUpdateClient();

  const [clientType, setClientType] = useState<ClientType>(ClientType.Company);
  const [ownerId, setOwnerId] = useState('');
  const [status, setStatus] = useState('Active');
  const [favorite, setFavorite] = useState(false);
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    status: 'Active',
    clientType: ClientType.Company,
    notes: '',
  });

  const isDirty =
    status.trim() !== initialValuesRef.current.status ||
    clientType !== initialValuesRef.current.clientType ||
    notes.trim() !== initialValuesRef.current.notes;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (client) {
      setClientType(client.clientType || ClientType.Company);
      setOwnerId(client.ownerId || '');
      setStatus(client.status || 'Active');
      setFavorite(client.favorite || false);
      setNotes(client.notes || '');
      initialValuesRef.current = {
        status: client.status || 'Active',
        clientType: client.clientType || ClientType.Company,
        notes: client.notes || '',
      };
    }
  }, [client]);

  const handleSubmit = async () => {
    if (!status.trim()) {
      setValidationError('Status is required');
      showToast('Status is required', 'warning');
      return;
    }

    setValidationError('');

    const payload: any = {
      clientType,
      status: status.trim(),
      favorite,
    };

    if (ownerId.trim()) payload.ownerId = ownerId.trim();
    if (notes.trim()) payload.notes = notes.trim();

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Client updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Client created successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save client';
      setValidationError(msg);
      showToast(msg, 'error');
    }
  };

  const formError = validationError || (createMutation.error as any)?.message || (updateMutation.error as any)?.message;

  const ClientTypeOptions = Object.values(ClientType);

  return (
    <RootLayout scrollable={false}>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={formError}
        submitLabel={isEditing ? 'Save Changes' : 'Create Client'}
      >
        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Client Type *</Text>
          <View style={styles.chipsRow}>
            {ClientTypeOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[
                  styles.chip,
                  { borderColor: theme.colors.border },
                  clientType === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }
                ]}
                onPress={() => setClientType(opt)}
              >
                <Text style={{ color: clientType === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <EntityField
          label="Status"
          value={status}
          onChangeText={setStatus}
          placeholder="e.g. Active, Lead, Prospect, Retained"
          editable={!isSubmitting}
        />

        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Mark as Favorite</Text>
          <Switch value={favorite} onValueChange={setFavorite} disabled={isSubmitting} />
        </View>

        <EntityField
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Key stakeholders, contract terms..."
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
