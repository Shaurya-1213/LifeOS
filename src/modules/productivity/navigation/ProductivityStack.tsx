import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PlannerStackParamList } from '@/shared/types/navigation';
import { ProductivityDashboardScreen } from '../screens/ProductivityDashboardScreen';

const Stack = createNativeStackNavigator<PlannerStackParamList>();

export function ProductivityStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PlannerScreen" component={ProductivityDashboardScreen} />
    </Stack.Navigator>
  );
}
