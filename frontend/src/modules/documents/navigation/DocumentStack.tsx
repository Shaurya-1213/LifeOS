import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DocumentDashboardScreen } from '../screens/DocumentDashboardScreen';
import { DocumentLibraryScreen } from '../screens/DocumentLibraryScreen';
import { DocumentDetailsScreen } from '../screens/DocumentDetailsScreen';
import { DocumentFormScreen } from '../screens/DocumentFormScreen';
import { DocumentCategoriesScreen } from '../screens/DocumentCategoriesScreen';
import { DocumentTagsScreen } from '../screens/DocumentTagsScreen';
import { DocumentAnalyticsScreen } from '../screens/DocumentAnalyticsScreen';
import { ExpiryCenterScreen } from '../screens/ExpiryCenterScreen';
import { DocumentStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<DocumentStackParamList>();

export function DocumentStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DocumentDashboard" component={DocumentDashboardScreen} />
      <Stack.Screen name="DocumentList" component={DocumentLibraryScreen} />
      <Stack.Screen name="DocumentDetails" component={DocumentDetailsScreen} />
      <Stack.Screen name="UploadDocument" component={DocumentFormScreen} />
      <Stack.Screen name="Categories" component={DocumentCategoriesScreen} />
      <Stack.Screen name="Tags" component={DocumentTagsScreen} />
      <Stack.Screen name="DocumentAnalytics" component={DocumentAnalyticsScreen} />
      <Stack.Screen name="ExpiryCenter" component={ExpiryCenterScreen} />
    </Stack.Navigator>
  );
}
