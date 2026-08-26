import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { VehicleDashboardScreen } from '../screens/VehicleDashboardScreen';
import { VehicleListScreen } from '../screens/VehicleListScreen';
import { VehicleDetailsScreen } from '../screens/VehicleDetailsScreen';
import { AddEditVehicleScreen } from '../screens/AddEditVehicleScreen';
import { VehicleServiceMaintenanceScreen } from '../screens/VehicleServiceMaintenanceScreen';
import { ServiceHistoryScreen } from '../screens/ServiceHistoryScreen';
import { FuelHistoryScreen } from '../screens/FuelHistoryScreen';
import { RepairHistoryScreen } from '../screens/RepairHistoryScreen';
import { PollutionCertificatesScreen } from '../screens/PollutionCertificatesScreen';
import { VehicleDocumentsScreen } from '../screens/VehicleDocumentsScreen';
import { VehicleInsuranceScreen } from '../screens/VehicleInsuranceScreen';
import { VehicleExpensesScreen } from '../screens/VehicleExpensesScreen';
import { ChallansScreen } from '../screens/ChallansScreen';
import { VehicleAnalyticsScreen } from '../screens/VehicleAnalyticsScreen';
import { VehicleStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<VehicleStackParamList>();

export function VehicleStack() {
  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="VehicleDashboard" component={VehicleDashboardScreen} />
        <Stack.Screen name="VehicleList" component={VehicleListScreen} />
        <Stack.Screen name="VehicleDetails" component={VehicleDetailsScreen} />
        <Stack.Screen name="AddEditVehicle" component={AddEditVehicleScreen} />
        <Stack.Screen name="ServiceHistory" component={ServiceHistoryScreen} />
        <Stack.Screen name="VehicleServiceMaintenance" component={VehicleServiceMaintenanceScreen} />
        <Stack.Screen name="FuelHistory" component={FuelHistoryScreen} />
        <Stack.Screen name="RepairHistory" component={RepairHistoryScreen} />
        <Stack.Screen name="PollutionCertificates" component={PollutionCertificatesScreen} />
        <Stack.Screen name="VehicleDocuments" component={VehicleDocumentsScreen} />
        <Stack.Screen name="VehicleInsurance" component={VehicleInsuranceScreen} />
        <Stack.Screen name="VehicleExpenses" component={VehicleExpensesScreen} />
        <Stack.Screen name="Challans" component={ChallansScreen} />
        <Stack.Screen name="VehicleAnalytics" component={VehicleAnalyticsScreen} />
      </Stack.Navigator>
    </View>
  );
}
