import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useCompany, useCreateCompany, useUpdateCompany } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { CompanyStatus } from '../types';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function CompanyFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const showToast = useToastStore((s) => s.showToast);

  const { data: company } = useCompany(id);
  const createMutation = useCreateCompany();
  const updateMutation = useUpdateCompany();

  const [name, setName] = useState('');
  const [legalName, setLegalName] = useState('');
  const [description, setDescription] = useState('');
  const [industry, setIndustry] = useState('');
  const [website, setWebsite] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [foundedDate, setFoundedDate] = useState('');
  const [status, setStatus] = useState<CompanyStatus>(CompanyStatus.Active);
  const [favorite, setFavorite] = useState(false);
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    name: '',
    industry: '',
    status: CompanyStatus.Active,
    notes: '',
  });

  const isDirty =
    name.trim() !== initialValuesRef.current.name ||
    industry.trim() !== initialValuesRef.current.industry ||
    status !== initialValuesRef.current.status ||
    notes.trim() !== initialValuesRef.current.notes;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (company) {
      setName(company.name || '');
      setLegalName(company.legalName || '');
      setDescription(company.description || '');
      setIndustry(company.industry || '');
      setWebsite(company.website || '');
      setEmail(company.email || '');
      setPhone(company.phone || '');
      setAddress(company.address || '');
      setFoundedDate(company.foundedDate ? new Date(company.foundedDate).toISOString().split('T')[0] : '');
      setStatus(company.status || CompanyStatus.Active);
      setFavorite(company.favorite || false);
      setNotes(company.notes || '');
      initialValuesRef.current = {
        name: company.name || '',
        industry: company.industry || '',
        status: company.status || CompanyStatus.Active,
        notes: company.notes || '',
      };
    }
  }, [company]);

  const handleSubmit = async () => {
    if (!name.trim()) {
      setValidationError('Company name is required');
      showToast('Company name is required', 'warning');
      return;
    }

    setValidationError('');

    const payload: any = {
      name: name.trim(),
      status,
      favorite,
    };

    if (legalName.trim()) payload.legalName = legalName.trim();
    if (description.trim()) payload.description = description.trim();
    if (industry.trim()) payload.industry = industry.trim();
    if (website.trim()) payload.website = website.trim();
    if (email.trim()) payload.email = email.trim();
    if (phone.trim()) payload.phone = phone.trim();
    if (address.trim()) payload.address = address.trim();
    if (foundedDate.trim()) payload.foundedDate = foundedDate.trim();
    if (notes.trim()) payload.notes = notes.trim();

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Company updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Company created successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save company';
      setValidationError(msg);
      showToast(msg, 'error');
    }
  };

  const formError = validationError || (createMutation.error as any)?.message || (updateMutation.error as any)?.message;

  const StatusOptions = Object.values(CompanyStatus);

  return (
    <RootLayout scrollable={false}>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={formError}
        submitLabel={isEditing ? 'Save Changes' : 'Create Company'}
      >
        <EntityField
          label="Company Name *"
          value={name}
          onChangeText={setName}
          placeholder="e.g. Acme Corporation"
          editable={!isSubmitting}
        />
        <EntityField
          label="Legal / Registered Name"
          value={legalName}
          onChangeText={setLegalName}
          placeholder="e.g. Acme Tech Pvt Ltd"
          editable={!isSubmitting}
        />
        <EntityField
          label="Industry / Sector"
          value={industry}
          onChangeText={setIndustry}
          placeholder="e.g. Software, E-Commerce"
          editable={!isSubmitting}
        />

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

        <EntityField
          label="Website"
          value={website}
          onChangeText={setWebsite}
          placeholder="https://..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Official Email"
          value={email}
          onChangeText={setEmail}
          placeholder="contact@..."
          keyboardType="email-address"
          editable={!isSubmitting}
        />
        <EntityField
          label="Phone"
          value={phone}
          onChangeText={setPhone}
          placeholder="+1 ..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Address / HQ Location"
          value={address}
          onChangeText={setAddress}
          placeholder="City, Country"
          editable={!isSubmitting}
        />
        <EntityField
          label="Founded Date (YYYY-MM-DD)"
          value={foundedDate}
          onChangeText={setFoundedDate}
          placeholder="2020-01-01"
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
          placeholder="Brief company summary..."
          multiline
          editable={!isSubmitting}
        />
        <EntityField
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Internal notes..."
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
