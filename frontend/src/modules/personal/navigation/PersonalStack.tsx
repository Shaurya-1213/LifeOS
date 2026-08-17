import React from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PersonalDashboardScreen } from '../screens/PersonalDashboardScreen';
import { FamilyListScreen } from '../screens/FamilyListScreen';
import { PersonDetailsScreen } from '../screens/PersonDetailsScreen';
import { PersonFormScreen } from '../screens/PersonFormScreen';
import { MedicalDashboardScreen } from '../screens/MedicalDashboardScreen';
import { MedicalRecordDetailsScreen } from '../screens/MedicalRecordDetailsScreen';
import { MedicalRecordFormScreen } from '../screens/MedicalRecordFormScreen';
import { RelationshipDashboardScreen } from '../screens/RelationshipDashboardScreen';
import { EmergencyContactsScreen } from '../screens/EmergencyContactsScreen';
import { InsuranceDashboardScreen } from '../screens/InsuranceDashboardScreen';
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
        <Stack.Screen name="MedicalDashboard" component={MedicalDashboardScreen} />
        <Stack.Screen name="MedicalRecordDetails" component={MedicalRecordDetailsScreen} />
        <Stack.Screen name="AddEditMedical" component={MedicalRecordFormScreen} />
        <Stack.Screen name="RelationshipDashboard" component={RelationshipDashboardScreen} />
        <Stack.Screen name="EmergencyContacts" component={EmergencyContactsScreen} />
        <Stack.Screen name="InsuranceDashboard" component={InsuranceDashboardScreen} />
      </Stack.Navigator>
    </View>
  );
}
