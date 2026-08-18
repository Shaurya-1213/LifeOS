import React from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useVehicle, useDeleteVehicle } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { EntityContextPanel } from '@/shared/components/context/EntityContextPanel';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function VehicleDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const { data: vehicle, isLoading, error, refetch } = useVehicle(id);
  const deleteMutation = useDeleteVehicle();
  const showToast = useToastStore((s) => s.showToast);

  const handleDelete = () => {
    Alert.alert('Delete Vehicle', 'Are you sure you want to delete this vehicle?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          await deleteMutation.mutateAsync(id);
          showToast('Vehicle deleted successfully', 'success');
          navigation.goBack();
        } catch (e: any) {
          const msg = e?.response?.data?.message || 'Failed to delete vehicle';
          showToast(msg, 'error');
        }
      }}
    ]);
  };

  return (
    <RootLayout scrollable>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {vehicle && (
          <View style={styles.container}>
            <EntityHeader 
              title={`${vehicle.brand} ${vehicle.model}`} 
              subtitle={vehicle.registrationNumber} 
              onEdit={() => navigation.navigate('AddEditVehicle', { id: vehicle._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />

            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                onPress={() => navigation.navigate('ServiceHistory', { vehicleId: vehicle._id })}
              >
                <Ionicons name="construct-outline" size={15} color={theme.colors.primary} />
                <Text style={[styles.actionBtnText, { color: theme.colors.text }]}>Service</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                onPress={() => navigation.navigate('FuelHistory', { vehicleId: vehicle._id })}
              >
                <Ionicons name="speedometer-outline" size={15} color={theme.colors.primary} />
                <Text style={[styles.actionBtnText, { color: theme.colors.text }]}>Fuel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                onPress={() => navigation.navigate('RepairHistory', { vehicleId: vehicle._id })}
              >
                <Ionicons name="build-outline" size={15} color={theme.colors.primary} />
                <Text style={[styles.actionBtnText, { color: theme.colors.text }]}>Repairs</Text>
              </TouchableOpacity>
            </View>
            
            <EntityField label="Vehicle Type" value={vehicle.vehicleType || ''} readonly />
            <EntityField label="Fuel Type" value={vehicle.fuelType || ''} readonly />
            <EntityField label="Variant" value={vehicle.variant || ''} readonly />
            <EntityField label="Year" value={vehicle.manufacturerYear?.toString() || ''} readonly />
            <EntityField label="Current Odometer" value={vehicle.currentOdometer ? `${vehicle.currentOdometer.toLocaleString()} km` : ''} readonly />
            <EntityField label="Notes" value={vehicle.notes || ''} readonly />

            <EntityContextPanel entityId={vehicle._id} entityType="Vehicle" domain="Vehicle" />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, paddingBottom: 24 },
  actionsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 8 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1 },
  actionBtnText: { fontSize: 13, fontWeight: '600' }
});
