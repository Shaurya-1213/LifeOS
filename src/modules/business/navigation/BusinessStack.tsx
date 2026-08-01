import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BusinessDashboardScreen } from '../screens/BusinessDashboardScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { BusinessStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<BusinessStackParamList>();

export function BusinessStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BusinessDashboard" component={BusinessDashboardScreen} />
      <Stack.Screen name="CompanyList" component={PlaceholderScreen} />
      <Stack.Screen name="CompanyDetails" component={PlaceholderScreen} />
      <Stack.Screen name="ProjectList" component={PlaceholderScreen} />
      <Stack.Screen name="ProjectDetails" component={PlaceholderScreen} />
      <Stack.Screen name="IdeaList" component={PlaceholderScreen} />
      <Stack.Screen name="IdeaDetails" component={PlaceholderScreen} />
      <Stack.Screen name="ClientList" component={PlaceholderScreen} />
      <Stack.Screen name="ClientDetails" component={PlaceholderScreen} />
      <Stack.Screen name="MeetingCalendar" component={PlaceholderScreen} />
      <Stack.Screen name="MeetingDetails" component={PlaceholderScreen} />
      <Stack.Screen name="BusinessAnalytics" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
