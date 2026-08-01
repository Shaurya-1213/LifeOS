import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DocumentDashboardScreen } from '../screens/DocumentDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { DocumentStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<DocumentStackParamList>();

export function DocumentStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DocumentDashboard" component={DocumentDashboardScreen} />
      <Stack.Screen name="DocumentList" component={PlaceholderScreen} />
      <Stack.Screen name="DocumentDetails" component={PlaceholderScreen} />
      <Stack.Screen name="UploadDocument" component={PlaceholderScreen} />
      <Stack.Screen name="Categories" component={PlaceholderScreen} />
      <Stack.Screen name="Tags" component={PlaceholderScreen} />
      <Stack.Screen name="DocumentAnalytics" component={PlaceholderScreen} />
      <Stack.Screen name="ExpiryCenter" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
