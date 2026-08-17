import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootNavigationParamList } from '@/shared/types/navigation';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { useAuth } from '@/core/auth/AuthProvider';
import { OnboardingScreen } from '@/modules/onboarding/screens/OnboardingScreen';
import { storageAdapter } from '@/core/storage/StorageAdapter';

const Stack = createNativeStackNavigator<RootNavigationParamList>();
const ONBOARDING_STORAGE_KEY = 'lifeos_onboarding_completed';

export function RootNavigator() {
  const { status } = useAuth();
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean | null>(null);

  useEffect(() => {
    if (status === 'authenticated') {
      storageAdapter.get<boolean>(ONBOARDING_STORAGE_KEY).then((completed) => {
        setHasCompletedOnboarding(!!completed);
      });
    }
  }, [status]);

  if (status === 'authenticated' && hasCompletedOnboarding === false) {
    return <OnboardingScreen onComplete={() => setHasCompletedOnboarding(true)} />;
  }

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
