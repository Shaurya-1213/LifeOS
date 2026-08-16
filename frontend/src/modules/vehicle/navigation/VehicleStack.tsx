import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { VehicleDashboardScreen } from '../screens/VehicleDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { VehicleListScreen } from '../screens/VehicleListScreen';
import { VehicleDetailsScreen } from '../screens/VehicleDetailsScreen';
import { VehicleFormScreen } from '../screens/VehicleFormScreen';
import { VehicleStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<VehicleStackParamList>();

export function VehicleStack() {
  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="VehicleDashboard" component={VehicleDashboardScreen} />
        <Stack.Screen name="VehicleList" component={VehicleListScreen} />
        <Stack.Screen name="VehicleDetails" component={VehicleDetailsScreen} />
        <Stack.Screen name="AddEditVehicle" component={VehicleFormScreen} />
        <Stack.Screen name="ServiceHistory" component={PlaceholderScreen} />
        <Stack.Screen name="FuelHistory" component={PlaceholderScreen} />
        <Stack.Screen name="RepairHistory" component={PlaceholderScreen} />
        <Stack.Screen name="PollutionCertificates" component={PlaceholderScreen} />
        <Stack.Screen name="VehicleDocuments" component={PlaceholderScreen} />
        <Stack.Screen name="Challans" component={PlaceholderScreen} />
        <Stack.Screen name="VehicleAnalytics" component={PlaceholderScreen} />
      </Stack.Navigator>
    </View>
  );
}
