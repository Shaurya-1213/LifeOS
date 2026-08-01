import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { VehicleDashboardScreen } from '../screens/VehicleDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { VehicleStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<VehicleStackParamList>();

export function VehicleStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="VehicleDashboard" component={VehicleDashboardScreen} />
      <Stack.Screen name="VehicleList" component={PlaceholderScreen} />
      <Stack.Screen name="VehicleDetails" component={PlaceholderScreen} />
      <Stack.Screen name="AddEditVehicle" component={PlaceholderScreen} />
      <Stack.Screen name="ServiceHistory" component={PlaceholderScreen} />
      <Stack.Screen name="FuelHistory" component={PlaceholderScreen} />
      <Stack.Screen name="RepairHistory" component={PlaceholderScreen} />
      <Stack.Screen name="PollutionCertificates" component={PlaceholderScreen} />
      <Stack.Screen name="VehicleDocuments" component={PlaceholderScreen} />
      <Stack.Screen name="Challans" component={PlaceholderScreen} />
      <Stack.Screen name="VehicleAnalytics" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
