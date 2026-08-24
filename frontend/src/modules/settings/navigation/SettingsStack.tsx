import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '@/shared/types/navigation';
import { SettingsScreen } from '@/modules/settings/screens/SettingsScreen';
import { AccountScreen } from '@/modules/settings/screens/AccountScreen';
import { PersonalizationDashboardScreen } from '@/modules/personalization/screens/PersonalizationDashboardScreen';
import { WorkspaceCreateScreen } from '@/modules/workspaces/screens/WorkspaceCreateScreen';
import { WorkspaceMembersScreen } from '@/modules/workspaces/screens/WorkspaceMembersScreen';
import { WorkspaceSettingsScreen } from '@/modules/workspaces/screens/WorkspaceSettingsScreen';
import { SecurityDashboardScreen } from '@/modules/security/screens/SecurityDashboardScreen';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

export function SettingsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
      <Stack.Screen name="AccountScreen" component={AccountScreen} />
      <Stack.Screen name="PersonalizationDashboard" component={PersonalizationDashboardScreen} />
      <Stack.Screen name="WorkspaceCreateScreen" component={WorkspaceCreateScreen} />
      <Stack.Screen name="WorkspaceMembersScreen" component={WorkspaceMembersScreen} />
      <Stack.Screen name="WorkspaceSettingsScreen" component={WorkspaceSettingsScreen} />
      <Stack.Screen name="SecurityDashboardScreen" component={SecurityDashboardScreen} />
    </Stack.Navigator>
  );
}
