import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BusinessDashboardScreen } from '../screens/BusinessDashboardScreen';
import { CompanyListScreen } from '../screens/CompanyListScreen';
import { CompanyDetailsScreen } from '../screens/CompanyDetailsScreen';
import { CompanyFormScreen } from '../screens/CompanyFormScreen';
import { ProjectListScreen } from '../screens/ProjectListScreen';
import { ProjectDetailsScreen } from '../screens/ProjectDetailsScreen';
import { ProjectFormScreen } from '../screens/ProjectFormScreen';
import { IdeaListScreen } from '../screens/IdeaListScreen';
import { IdeaDetailsScreen } from '../screens/IdeaDetailsScreen';
import { IdeaFormScreen } from '../screens/IdeaFormScreen';
import { ClientListScreen } from '../screens/ClientListScreen';
import { ClientDetailsScreen } from '../screens/ClientDetailsScreen';
import { ClientFormScreen } from '../screens/ClientFormScreen';
import { MeetingCalendarScreen } from '../screens/MeetingCalendarScreen';
import { MeetingDetailsScreen } from '../screens/MeetingDetailsScreen';
import { MeetingFormScreen } from '../screens/MeetingFormScreen';
import { BusinessAnalyticsScreen } from '../screens/BusinessAnalyticsScreen';
import { BusinessStackParamList } from '@/shared/types/navigation';

const Stack = createNativeStackNavigator<BusinessStackParamList>();

export function BusinessStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BusinessDashboard" component={BusinessDashboardScreen} />
      <Stack.Screen name="CompanyList" component={CompanyListScreen} />
      <Stack.Screen name="CompanyDetails" component={CompanyDetailsScreen} />
      <Stack.Screen name="AddEditCompany" component={CompanyFormScreen} />
      <Stack.Screen name="ProjectList" component={ProjectListScreen} />
      <Stack.Screen name="ProjectDetails" component={ProjectDetailsScreen} />
      <Stack.Screen name="AddEditProject" component={ProjectFormScreen} />
      <Stack.Screen name="IdeaList" component={IdeaListScreen} />
      <Stack.Screen name="IdeaDetails" component={IdeaDetailsScreen} />
      <Stack.Screen name="AddEditIdea" component={IdeaFormScreen} />
      <Stack.Screen name="ClientList" component={ClientListScreen} />
      <Stack.Screen name="ClientDetails" component={ClientDetailsScreen} />
      <Stack.Screen name="AddEditClient" component={ClientFormScreen} />
      <Stack.Screen name="MeetingCalendar" component={MeetingCalendarScreen} />
      <Stack.Screen name="MeetingDetails" component={MeetingDetailsScreen} />
      <Stack.Screen name="AddEditMeeting" component={MeetingFormScreen} />
      <Stack.Screen name="BusinessAnalytics" component={BusinessAnalyticsScreen} />
    </Stack.Navigator>
  );
}
