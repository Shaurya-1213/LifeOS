import React from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useTrip, travelKeys } from '../api/hooks';
import { travelApi } from '../api/travel.endpoints';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { EntityContextPanel } from '@/shared/components/context/EntityContextPanel';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function TripDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const queryClient = useQueryClient();
  const { theme } = useAppTheme();
  const { data: trip, isLoading, error, refetch } = useTrip(id);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  const showToast = useToastStore((s) => s.showToast);

  const handleDelete = () => {
    Alert.alert('Delete Trip', 'Are you sure you want to delete this trip?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        setIsDeleting(true);
        try {
          await travelApi.deleteTrip(id);
          showToast('Trip deleted successfully', 'success');
          queryClient.invalidateQueries({ queryKey: travelKeys.all(workspaceId) });
          navigation.goBack();
        } catch (e: any) {
          const msg = e?.response?.data?.message || 'Failed to delete trip';
          showToast(msg, 'error');
          setIsDeleting(false);
        }
      }}
    ]);
  };

  return (
    <RootLayout scrollable>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {trip && (
          <View style={styles.container}>
            <EntityHeader 
              title={trip.title} 
              subtitle={trip.status} 
              onEdit={() => navigation.navigate('AddEditTrip', { id: trip._id })}
              onDelete={handleDelete}
              isDeleting={isDeleting}
            />
            
            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                onPress={() => navigation.navigate('ItineraryPlanner', { tripId: trip._id })}
              >
                <Ionicons name="calendar-outline" size={16} color={theme.colors.primary} />
                <Text style={[styles.actionBtnText, { color: theme.colors.text }]}>Itinerary</Text>
              </TouchableOpacity>
            </View>

            <EntityField label="Description" value={trip.description || ''} readonly />
            <EntityField label="Start Date" value={trip.startDate ? new Date(trip.startDate).toLocaleDateString() : ''} readonly />
            <EntityField label="End Date" value={trip.endDate ? new Date(trip.endDate).toLocaleDateString() : ''} readonly />
            <EntityField label="Estimated Budget" value={trip.estimatedBudget ? `${trip.estimatedBudget} ${trip.currency || 'USD'}` : ''} readonly />
            <EntityField label="Actual Expense" value={trip.actualExpense ? `${trip.actualExpense} ${trip.currency || 'USD'}` : ''} readonly />
            <EntityField label="Notes" value={trip.notes || ''} readonly />

            <EntityContextPanel entityId={trip._id} entityType="Trip" domain="Travel" />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, paddingBottom: 24 },
  actionsRow: { flexDirection: 'row', gap: 10, marginVertical: 8 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1 },
  actionBtnText: { fontSize: 13, fontWeight: '600' }
});
