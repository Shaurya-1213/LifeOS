import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useProject, useCreateProject, useUpdateProject, useCompanies } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { ProjectStatus, ProjectPriority } from '../types';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function ProjectFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const showToast = useToastStore((s) => s.showToast);

  const { data: project } = useProject(id);
  const { data: companies } = useCompanies();
  const createMutation = useCreateProject();
  const updateMutation = useUpdateProject();

  const [companyId, setCompanyId] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<ProjectStatus>(ProjectStatus.Active);
  const [priority, setPriority] = useState<ProjectPriority>(ProjectPriority.Medium);
  const [startDate, setStartDate] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [budget, setBudget] = useState('');
  const [actualCost, setActualCost] = useState('');
  const [favorite, setFavorite] = useState(false);
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    name: '',
    companyId: '',
    status: ProjectStatus.Active,
    notes: '',
  });

  const isDirty =
    name.trim() !== initialValuesRef.current.name ||
    companyId !== initialValuesRef.current.companyId ||
    status !== initialValuesRef.current.status ||
    notes.trim() !== initialValuesRef.current.notes;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (companies && companies.length > 0 && !companyId) {
      setCompanyId(companies[0]._id);
    }
  }, [companies, companyId]);

  useEffect(() => {
    if (project) {
      if (project.company) setCompanyId(project.company);
      setName(project.name || '');
      setDescription(project.description || '');
      setStatus(project.status || ProjectStatus.Active);
      setPriority(project.priority || ProjectPriority.Medium);
      setStartDate(project.startDate ? new Date(project.startDate).toISOString().split('T')[0] : '');
      setTargetDate(project.targetDate ? new Date(project.targetDate).toISOString().split('T')[0] : '');
      setBudget(project.budget?.toString() || '');
      setActualCost(project.actualCost?.toString() || '');
      setFavorite(project.favorite || false);
      setNotes(project.notes || '');
      initialValuesRef.current = {
        name: project.name || '',
        companyId: project.company || '',
        status: project.status || ProjectStatus.Active,
        notes: project.notes || '',
      };
    }
  }, [project]);

  const handleSubmit = async () => {
    if (!name.trim()) {
      setValidationError('Project name is required');
      showToast('Project name is required', 'warning');
      return;
    }

    setValidationError('');

    const validCompany = companyId || (companies && companies.length > 0 ? companies[0]._id : undefined);

    const payload: any = {
      name: name.trim(),
      status,
      priority,
      favorite,
    };

    if (validCompany) payload.company = validCompany;
    if (description.trim()) payload.description = description.trim();
    if (startDate.trim()) payload.startDate = startDate.trim();
    if (targetDate.trim()) payload.targetDate = targetDate.trim();
    if (budget.trim()) payload.budget = parseFloat(budget);
    if (actualCost.trim()) payload.actualCost = parseFloat(actualCost);
    if (notes.trim()) payload.notes = notes.trim();

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Project updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Project created successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save project';
      setValidationError(msg);
      showToast(msg, 'error');
    }
  };

  const formError = validationError || (createMutation.error as any)?.message || (updateMutation.error as any)?.message;

  const StatusOptions = Object.values(ProjectStatus);
  const PriorityOptions = Object.values(ProjectPriority);

  return (
    <RootLayout scrollable={false}>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={formError}
        submitLabel={isEditing ? 'Save Changes' : 'Create Project'}
      >
        <EntityField
          label="Project Name *"
          value={name}
          onChangeText={setName}
          placeholder="e.g. Mobile App Redesign"
          editable={!isSubmitting}
        />

        {companies && companies.length > 0 && (
          <View style={styles.pickerSection}>
            <Text style={[styles.label, { color: theme.colors.text }]}>Company</Text>
            <View style={styles.chipsRow}>
              {companies.map(c => (
                <TouchableOpacity
                  key={c._id}
                  disabled={isSubmitting}
                  style={[
                    styles.chip,
                    { borderColor: theme.colors.border },
                    companyId === c._id && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }
                  ]}
                  onPress={() => setCompanyId(c._id)}
                >
                  <Text style={{ color: companyId === c._id ? '#FFF' : theme.colors.text, fontSize: 12 }}>{c.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Status</Text>
          <View style={styles.chipsRow}>
            {StatusOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[
                  styles.chip,
                  { borderColor: theme.colors.border },
                  status === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }
                ]}
                onPress={() => setStatus(opt)}
              >
                <Text style={{ color: status === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Priority</Text>
          <View style={styles.chipsRow}>
            {PriorityOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[
                  styles.chip,
                  { borderColor: theme.colors.border },
                  priority === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }
                ]}
                onPress={() => setPriority(opt)}
              >
                <Text style={{ color: priority === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <EntityField
          label="Budget ($)"
          value={budget}
          onChangeText={setBudget}
          placeholder="50000"
          keyboardType="numeric"
          editable={!isSubmitting}
        />
        <EntityField
          label="Actual Cost ($)"
          value={actualCost}
          onChangeText={setActualCost}
          placeholder="20000"
          keyboardType="numeric"
          editable={!isSubmitting}
        />
        <EntityField
          label="Start Date (YYYY-MM-DD)"
          value={startDate}
          onChangeText={setStartDate}
          placeholder="2025-02-01"
          editable={!isSubmitting}
        />
        <EntityField
          label="Target Date (YYYY-MM-DD)"
          value={targetDate}
          onChangeText={setTargetDate}
          placeholder="2025-06-30"
          editable={!isSubmitting}
        />

        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Mark as Favorite</Text>
          <Switch value={favorite} onValueChange={setFavorite} disabled={isSubmitting} />
        </View>

        <EntityField
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Project objectives..."
          multiline
          editable={!isSubmitting}
        />
        <EntityField
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Internal deliverables..."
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
