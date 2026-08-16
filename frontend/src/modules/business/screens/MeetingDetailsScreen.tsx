import React from 'react';
import { View, Alert, Text, StyleSheet } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useMeeting, useDeleteMeeting } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function MeetingDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const { data: meeting, isLoading, error, refetch } = useMeeting(id);
  const deleteMutation = useDeleteMeeting();

  const handleDelete = () => {
    Alert.alert('Delete Meeting', 'Are you sure you want to delete this meeting?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteMutation.mutateAsync(id);
            navigation.goBack();
          } catch (e) {
            Alert.alert('Error', 'Failed to delete meeting');
          }
        },
      },
    ]);
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {meeting && (
          <View>
            <EntityHeader
              title={meeting.title}
              subtitle={[
                meeting.meetingDate ? new Date(meeting.meetingDate).toLocaleString() : '',
                meeting.meetingType,
              ].filter(Boolean).join(' · ')}
              onEdit={() => navigation.navigate('AddEditMeeting', { id: meeting._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />

            <EntityField
              label="Meeting Date & Time"
              value={meeting.meetingDate ? new Date(meeting.meetingDate).toLocaleString() : ''}
              readonly
            />
            <EntityField label="Meeting Type" value={meeting.meetingType} readonly />
            <EntityField label="Location / Link" value={meeting.location || ''} readonly />
            <EntityField label="Favorite" value={meeting.favorite ? 'Yes' : 'No'} readonly />
            <EntityField label="Agenda" value={meeting.agenda || ''} readonly />
            <EntityField label="Meeting Minutes & Notes" value={meeting.meetingNotes || ''} readonly />

            {meeting.actionItems && meeting.actionItems.length > 0 && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Action Items</Text>
                {meeting.actionItems.map((item, i) => (
                  <View key={i} style={[styles.actionCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.actionTitle, { color: theme.colors.text }]}>
                      {item.completed ? '✓ ' : '○ '}
                      {item.title}
                    </Text>
                    {item.assignee && (
                      <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>Assignee: {item.assignee}</Text>
                    )}
                    {item.dueDate && (
                      <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>
                        Due: {new Date(item.dueDate).toLocaleDateString()}
                      </Text>
                    )}
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  actionCard: { padding: 12, borderRadius: 8, borderWidth: 1, marginBottom: 8 },
  actionTitle: { fontSize: 14, fontWeight: 'bold', marginBottom: 4 },
});
