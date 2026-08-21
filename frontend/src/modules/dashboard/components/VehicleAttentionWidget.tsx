import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useVehicleDashboard } from '@/modules/vehicle/api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function VehicleAttentionWidget() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: dashboard } = useVehicleDashboard();

  if (!dashboard || !dashboard.vehicles || dashboard.vehicles.length === 0) {
    return null; // Do not render if no vehicles
  }

  const vehicleCount = dashboard.vehicles.length;
  const primaryVehicle = dashboard.vehicles[0];

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
      onPress={() => navigation.navigate('VehicleStack', { screen: 'VehicleDashboard' })}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="car-outline" size={20} color={theme.colors.primary} />
          <Text style={[styles.title, { color: theme.colors.text }]}>Garage & Vehicles</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={theme.colors.text + '60'} />
      </View>

      <Text style={[styles.summaryText, { color: theme.colors.text + '90' }]}>
        {primaryVehicle ? `${primaryVehicle.brand} ${primaryVehicle.model} (${primaryVehicle.registrationNumber})` : `${vehicleCount} vehicles monitored`}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  title: { fontSize: 15, fontWeight: '700' },
  summaryText: { fontSize: 13 },
});
