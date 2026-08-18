import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useMeeting, useCreateMeeting, useUpdateMeeting } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { MeetingType } from '../types';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function MeetingFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const showToast = useToastStore((s) => s.showToast);

  const { data: meeting } = useMeeting(id);
  const createMutation = useCreateMeeting();
  const updateMutation = useUpdateMeeting();

  const [title, setTitle] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingType, setMeetingType] = useState<MeetingType>(MeetingType.Online);
  const [location, setLocation] = useState('');
  const [agenda, setAgenda] = useState('');
  const [meetingNotes, setMeetingNotes] = useState('');
  const [favorite, setFavorite] = useState(false);
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    title: '',
    meetingDate: '',
    location: '',
    agenda: '',
  });

  const isDirty =
    title.trim() !== initialValuesRef.current.title ||
    meetingDate.trim() !== initialValuesRef.current.meetingDate ||
    location.trim() !== initialValuesRef.current.location ||
    agenda.trim() !== initialValuesRef.current.agenda;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (meeting) {
      setTitle(meeting.title || '');
      setMeetingDate(meeting.meetingDate ? new Date(meeting.meetingDate).toISOString().split('T')[0] : '');
      setMeetingType(meeting.meetingType || MeetingType.Online);
      setLocation(meeting.location || '');
      setAgenda(meeting.agenda || '');
      setMeetingNotes(meeting.meetingNotes || '');
      setFavorite(meeting.favorite || false);
      initialValuesRef.current = {
        title: meeting.title || '',
        meetingDate: meeting.meetingDate ? new Date(meeting.meetingDate).toISOString().split('T')[0] : '',
        location: meeting.location || '',
        agenda: meeting.agenda || '',
      };
    }
  }, [meeting]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setValidationError('Meeting title is required');
      showToast('Meeting title is required', 'warning');
      return;
    }

    setValidationError('');

    const validDate = meetingDate.trim() || new Date().toISOString().split('T')[0];

    const payload: any = {
      title: title.trim(),
      meetingDate: validDate,
      meetingType,
      favorite,
    };

    if (location.trim()) payload.location = location.trim();
    if (agenda.trim()) payload.agenda = agenda.trim();
    if (meetingNotes.trim()) payload.meetingNotes = meetingNotes.trim();

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Meeting updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Meeting scheduled successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save meeting';
      setValidationError(msg);
      showToast(msg, 'error');
    }
  };

  const formError = validationError || (createMutation.error as any)?.message || (updateMutation.error as any)?.message;

  const MeetingTypeOptions = Object.values(MeetingType);

  return (
    <RootLayout scrollable={false}>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={formError}
        submitLabel={isEditing ? 'Save Changes' : 'Schedule Meeting'}
      >
        <EntityField
          label="Meeting Title *"
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Q1 Strategy Review"
          editable={!isSubmitting}
        />
        <EntityField
          label="Meeting Date (YYYY-MM-DD)"
          value={meetingDate}
          onChangeText={setMeetingDate}
          placeholder="2025-02-15"
          editable={!isSubmitting}
        />

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Meeting Format</Text>
          <View style={styles.chipsRow}>
            {MeetingTypeOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[
                  styles.chip,
                  { borderColor: theme.colors.border },
                  meetingType === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }
                ]}
                onPress={() => setMeetingType(opt)}
              >
                <Text style={{ color: meetingType === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <EntityField
          label="Location / Video Call Link"
          value={location}
          onChangeText={setLocation}
          placeholder="e.g. Google Meet link or Room 402"
          editable={!isSubmitting}
        />
        <EntityField
          label="Agenda"
          value={agenda}
          onChangeText={setAgenda}
          placeholder="Key discussion points..."
          multiline
          editable={!isSubmitting}
        />

        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Mark as Favorite</Text>
          <Switch value={favorite} onValueChange={setFavorite} disabled={isSubmitting} />
        </View>

        <EntityField
          label="Meeting Notes / Minutes"
          value={meetingNotes}
          onChangeText={setMeetingNotes}
          placeholder="Take notes during or after meeting..."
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
