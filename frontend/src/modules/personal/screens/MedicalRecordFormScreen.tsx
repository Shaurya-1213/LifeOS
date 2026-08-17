import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useCreateMedicalRecord } from '../api/hooks';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function MedicalRecordFormScreen({ route }: any) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const createMutation = useCreateMedicalRecord();

  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [allergies, setAllergies] = useState('');
  const [chronicDiseases, setChronicDiseases] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = async () => {
    await createMutation.mutateAsync({
      personId: route.params?.personId || 'default',
      height: height ? Number(height) : undefined,
      weight: weight ? Number(weight) : undefined,
      allergies: allergies ? allergies.split(',').map(s => s.trim()) : [],
      chronicDiseases: chronicDiseases ? chronicDiseases.split(',').map(s => s.trim()) : [],
      notes: notes,
    });
    navigation.goBack();
  };

  return (
    <RootLayout scrollable>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Add Medical Record</Text>
      </View>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending}
        submitLabel="Save Medical Record"
      >
        <EntityField label="Height (cm)" value={height} onChangeText={setHeight} />
        <EntityField label="Weight (kg)" value={weight} onChangeText={setWeight} />
        <EntityField label="Allergies (comma-separated)" value={allergies} onChangeText={setAllergies} />
        <EntityField label="Chronic Conditions (comma-separated)" value={chronicDiseases} onChangeText={setChronicDiseases} />
        <EntityField label="Clinical Notes" value={notes} onChangeText={setNotes} />
      </EntityForm>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 16, paddingHorizontal: 4 },
  title: { fontSize: 24, fontWeight: 'bold' }
});
