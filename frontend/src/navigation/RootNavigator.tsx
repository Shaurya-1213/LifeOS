import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootNavigationParamList } from '@/shared/types/navigation';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { useAuth } from '@/core/auth/AuthProvider';

const Stack = createNativeStackNavigator<RootNavigationParamList>();

export function RootNavigator() {
  const { status } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {status === 'authenticated' ? (
        <Stack.Screen name="Main" component={MainTabs} />
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
