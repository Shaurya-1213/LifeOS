import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useIdea, useCreateIdea, useUpdateIdea } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { IdeaStage, ProjectPriority } from '../types';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function IdeaFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const showToast = useToastStore((s) => s.showToast);

  const { data: idea } = useIdea(id);
  const createMutation = useCreateIdea();
  const updateMutation = useUpdateIdea();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [stage, setStage] = useState<IdeaStage>(IdeaStage.Concept);
  const [priority, setPriority] = useState<ProjectPriority>(ProjectPriority.Medium);
  const [problemStatement, setProblemStatement] = useState('');
  const [solution, setSolution] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [marketSize, setMarketSize] = useState('');
  const [usp, setUsp] = useState('');
  const [estimatedRevenue, setEstimatedRevenue] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState('');
  const [estimatedTimeline, setEstimatedTimeline] = useState('');
  const [favorite, setFavorite] = useState(false);
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    title: '',
    description: '',
    stage: IdeaStage.Concept,
    notes: '',
  });

  const isDirty =
    title.trim() !== initialValuesRef.current.title ||
    description.trim() !== initialValuesRef.current.description ||
    stage !== initialValuesRef.current.stage ||
    notes.trim() !== initialValuesRef.current.notes;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (idea) {
      setTitle(idea.title || '');
      setDescription(idea.description || '');
      setCategory(idea.category || '');
      setStage(idea.stage || IdeaStage.Concept);
      setPriority(idea.priority || ProjectPriority.Medium);
      setProblemStatement(idea.problemStatement || '');
      setSolution(idea.solution || '');
      setTargetAudience(idea.targetAudience || '');
      setMarketSize(idea.marketSize || '');
      setUsp(idea.USP || '');
      setEstimatedRevenue(idea.estimatedRevenue?.toString() || '');
      setEstimatedBudget(idea.estimatedBudget?.toString() || '');
      setEstimatedTimeline(idea.estimatedTimeline || '');
      setFavorite(idea.favorite || false);
      setNotes(idea.notes || '');
      initialValuesRef.current = {
        title: idea.title || '',
        description: idea.description || '',
        stage: idea.stage || IdeaStage.Concept,
        notes: idea.notes || '',
      };
    }
  }, [idea]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setValidationError('Idea title is required');
      showToast('Idea title is required', 'warning');
      return;
    }
    if (!description.trim()) {
      setValidationError('Description is required');
      showToast('Description is required', 'warning');
      return;
    }

    setValidationError('');

    const payload: any = {
      title: title.trim(),
      description: description.trim(),
      stage,
      priority,
      favorite,
    };

    if (category.trim()) payload.category = category.trim();
    if (problemStatement.trim()) payload.problemStatement = problemStatement.trim();
    if (solution.trim()) payload.solution = solution.trim();
    if (targetAudience.trim()) payload.targetAudience = targetAudience.trim();
    if (marketSize.trim()) payload.marketSize = marketSize.trim();
    if (usp.trim()) payload.USP = usp.trim();
    if (estimatedRevenue.trim()) payload.estimatedRevenue = parseFloat(estimatedRevenue);
    if (estimatedBudget.trim()) payload.estimatedBudget = parseFloat(estimatedBudget);
    if (estimatedTimeline.trim()) payload.estimatedTimeline = estimatedTimeline.trim();
    if (notes.trim()) payload.notes = notes.trim();

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Idea updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Idea created successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save idea';
      setValidationError(msg);
      showToast(msg, 'error');
    }
  };

  const formError = validationError || (createMutation.error as any)?.message || (updateMutation.error as any)?.message;

  const StageOptions = Object.values(IdeaStage);
  const PriorityOptions = Object.values(ProjectPriority);

  return (
    <RootLayout scrollable={false}>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={formError}
        submitLabel={isEditing ? 'Save Changes' : 'Create Idea'}
      >
        <EntityField
          label="Idea Title *"
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. AI-Powered CRM for Freelancers"
          editable={!isSubmitting}
        />
        <EntityField
          label="Category / Industry"
          value={category}
          onChangeText={setCategory}
          placeholder="e.g. SaaS, Fintech"
          editable={!isSubmitting}
        />

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Stage</Text>
          <View style={styles.chipsRow}>
            {StageOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[
                  styles.chip,
                  { borderColor: theme.colors.border },
                  stage === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }
                ]}
                onPress={() => setStage(opt)}
              >
                <Text style={{ color: stage === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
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
          label="Problem Statement"
          value={problemStatement}
          onChangeText={setProblemStatement}
          placeholder="What pain point does this solve?"
          multiline
          editable={!isSubmitting}
        />
        <EntityField
          label="Proposed Solution"
          value={solution}
          onChangeText={setSolution}
          placeholder="How does your idea solve it?"
          multiline
          editable={!isSubmitting}
        />
        <EntityField
          label="Description *"
          value={description}
          onChangeText={setDescription}
          placeholder="Detailed explanation..."
          multiline
          editable={!isSubmitting}
        />
        <EntityField
          label="Target Audience"
          value={targetAudience}
          onChangeText={setTargetAudience}
          placeholder="e.g. Freelance designers"
          editable={!isSubmitting}
        />
        <EntityField
          label="Market Size"
          value={marketSize}
          onChangeText={setMarketSize}
          placeholder="e.g. $2.5B global market"
          editable={!isSubmitting}
        />
        <EntityField
          label="Unique Selling Proposition (USP)"
          value={usp}
          onChangeText={setUsp}
          placeholder="Why will customers choose you?"
          editable={!isSubmitting}
        />
        <EntityField
          label="Estimated Revenue ($)"
          value={estimatedRevenue}
          onChangeText={setEstimatedRevenue}
          placeholder="100000"
          keyboardType="numeric"
          editable={!isSubmitting}
        />
        <EntityField
          label="Estimated Budget ($)"
          value={estimatedBudget}
          onChangeText={setEstimatedBudget}
          placeholder="15000"
          keyboardType="numeric"
          editable={!isSubmitting}
        />
        <EntityField
          label="Estimated Timeline"
          value={estimatedTimeline}
          onChangeText={setEstimatedTimeline}
          placeholder="3 months to MVP"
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
          placeholder="Key findings, feedback..."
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
