import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PersonalDashboardScreen } from '../screens/PersonalDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { PersonalStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<PersonalStackParamList>();

export function PersonalStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PersonalDashboard" component={PersonalDashboardScreen} />
      <Stack.Screen name="FamilyList" component={PlaceholderScreen} />
      <Stack.Screen name="PersonDetails" component={PlaceholderScreen} />
      <Stack.Screen name="AddEditPerson" component={PlaceholderScreen} />
      <Stack.Screen name="MedicalDashboard" component={PlaceholderScreen} />
      <Stack.Screen name="MedicalRecordDetails" component={PlaceholderScreen} />
      <Stack.Screen name="AddEditMedical" component={PlaceholderScreen} />
      <Stack.Screen name="RelationshipDashboard" component={PlaceholderScreen} />
      <Stack.Screen name="EmergencyContacts" component={PlaceholderScreen} />
      <Stack.Screen name="InsuranceDashboard" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
