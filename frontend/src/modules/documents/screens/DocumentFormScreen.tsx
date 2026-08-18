import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useDocument, useCreateDocument, useUpdateDocument, useDocumentCategories } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { DocumentType, OwnerType, SecurityLevel } from '../types';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function DocumentFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const showToast = useToastStore((s) => s.showToast);

  const { data: doc } = useDocument(id);
  const { data: categories } = useDocumentCategories();
  const createMutation = useCreateDocument();
  const updateMutation = useUpdateDocument();

  const [title, setTitle] = useState('');
  const [documentType, setDocumentType] = useState<DocumentType>(DocumentType.Identity);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [ownerType, setOwnerType] = useState<OwnerType>(OwnerType.Person);
  const [ownerId, setOwnerId] = useState('');
  const [securityLevel, setSecurityLevel] = useState<SecurityLevel>(SecurityLevel.Private);
  const [documentNumber, setDocumentNumber] = useState('');
  const [issuingAuthority, setIssuingAuthority] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [favorite, setFavorite] = useState(false);
  const [tags, setTags] = useState('');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    title: '',
    documentType: DocumentType.Identity,
    selectedCategory: '',
    notes: '',
  });

  const isDirty =
    title.trim() !== initialValuesRef.current.title ||
    documentType !== initialValuesRef.current.documentType ||
    selectedCategory !== initialValuesRef.current.selectedCategory ||
    notes.trim() !== initialValuesRef.current.notes;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (categories && categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0]._id);
    }
  }, [categories, selectedCategory]);

  useEffect(() => {
    if (doc) {
      setTitle(doc.title || '');
      setDocumentType(doc.documentType || DocumentType.Identity);
      if (doc.category) setSelectedCategory(doc.category);
      setOwnerType(doc.ownerType || OwnerType.Person);
      setOwnerId(doc.ownerId || '');
      setSecurityLevel(doc.securityLevel || SecurityLevel.Private);
      setDocumentNumber(doc.documentNumber || '');
      setIssuingAuthority(doc.issuingAuthority || '');
      setIssueDate(doc.issueDate ? new Date(doc.issueDate).toISOString().split('T')[0] : '');
      setFavorite(doc.favorite || false);
      setTags((doc.tags || []).join(', '));
      setNotes(doc.notes || '');
      initialValuesRef.current = {
        title: doc.title || '',
        documentType: doc.documentType || DocumentType.Identity,
        selectedCategory: doc.category || '',
        notes: doc.notes || '',
      };
    }
  }, [doc]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setValidationError('Document title is required');
      showToast('Document title is required', 'warning');
      return;
    }

    setValidationError('');

    const categoryId = selectedCategory || (categories && categories.length > 0 ? categories[0]._id : undefined);

    const payload: any = {
      title: title.trim(),
      documentType,
      ownerType,
      securityLevel,
      favorite,
    };

    if (categoryId) payload.category = categoryId;
    if (ownerId.trim()) payload.ownerId = ownerId.trim();
    if (documentNumber.trim()) payload.documentNumber = documentNumber.trim();
    if (issuingAuthority.trim()) payload.issuingAuthority = issuingAuthority.trim();
    if (issueDate.trim()) payload.issueDate = issueDate.trim();
    if (tags.trim()) payload.tags = tags.split(',').map(t => t.trim()).filter(Boolean);
    if (notes.trim()) payload.notes = notes.trim();

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Document updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Document created successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save document';
      setValidationError(msg);
      showToast(msg, 'error');
    }
  };

  const formError = validationError || (createMutation.error as any)?.message || (updateMutation.error as any)?.message;

  const DocumentTypeOptions = Object.values(DocumentType).slice(0, 8);
  const SecurityLevelOptions = Object.values(SecurityLevel);

  return (
    <RootLayout scrollable={false}>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={formError}
        submitLabel={isEditing ? 'Save Changes' : 'Upload Document'}
      >
        <EntityField
          label="Document Title *"
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Passport, Tax Return 2025"
          editable={!isSubmitting}
        />

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Document Type *</Text>
          <View style={styles.chipsRow}>
            {DocumentTypeOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[
                  styles.chip,
                  { borderColor: theme.colors.border },
                  documentType === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }
                ]}
                onPress={() => setDocumentType(opt)}
              >
                <Text style={{ color: documentType === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {categories && categories.length > 0 && (
          <View style={styles.pickerSection}>
            <Text style={[styles.label, { color: theme.colors.text }]}>Category</Text>
            <View style={styles.chipsRow}>
              {categories.map(cat => (
                <TouchableOpacity
                  key={cat._id}
                  disabled={isSubmitting}
                  style={[
                    styles.chip,
                    { borderColor: theme.colors.border },
                    selectedCategory === cat._id && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }
                  ]}
                  onPress={() => setSelectedCategory(cat._id)}
                >
                  <Text style={{ color: selectedCategory === cat._id ? '#FFF' : theme.colors.text, fontSize: 12 }}>{cat.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Security Level</Text>
          <View style={styles.chipsRow}>
            {SecurityLevelOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[
                  styles.chip,
                  { borderColor: theme.colors.border },
                  securityLevel === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }
                ]}
                onPress={() => setSecurityLevel(opt)}
              >
                <Text style={{ color: securityLevel === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <EntityField
          label="Document Number / Identifier"
          value={documentNumber}
          onChangeText={setDocumentNumber}
          placeholder="e.g. AB123456"
          editable={!isSubmitting}
        />
        <EntityField
          label="Issuing Authority"
          value={issuingAuthority}
          onChangeText={setIssuingAuthority}
          placeholder="e.g. Govt of India, DMV"
          editable={!isSubmitting}
        />
        <EntityField
          label="Issue Date (YYYY-MM-DD)"
          value={issueDate}
          onChangeText={setIssueDate}
          placeholder="2025-01-15"
          editable={!isSubmitting}
        />

        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Mark as Favorite</Text>
          <Switch value={favorite} onValueChange={setFavorite} disabled={isSubmitting} />
        </View>

        <EntityField
          label="Tags (comma-separated)"
          value={tags}
          onChangeText={setTags}
          placeholder="Personal, Official, Finance..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Additional details..."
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
