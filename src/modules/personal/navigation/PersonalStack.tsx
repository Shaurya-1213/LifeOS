import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PersonalDashboardScreen } from '../screens/PersonalDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { FamilyListScreen } from '../screens/FamilyListScreen';
import { PersonDetailsScreen } from '../screens/PersonDetailsScreen';
import { PersonFormScreen } from '../screens/PersonFormScreen';
import { PersonalStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<PersonalStackParamList>();

export function PersonalStack() {
  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="PersonalDashboard" component={PersonalDashboardScreen} />
        <Stack.Screen name="FamilyList" component={FamilyListScreen} />
        <Stack.Screen name="PersonDetails" component={PersonDetailsScreen} />
        <Stack.Screen name="AddEditPerson" component={PersonFormScreen} />
        <Stack.Screen name="MedicalDashboard" component={PlaceholderScreen} />
        <Stack.Screen name="MedicalRecordDetails" component={PlaceholderScreen} />
        <Stack.Screen name="AddEditMedical" component={PlaceholderScreen} />
        <Stack.Screen name="RelationshipDashboard" component={PlaceholderScreen} />
        <Stack.Screen name="EmergencyContacts" component={PlaceholderScreen} />
        <Stack.Screen name="InsuranceDashboard" component={PlaceholderScreen} />
      </Stack.Navigator>
    </View>
  );
}
