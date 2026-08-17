import './src/global.css';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { store } from '@/store';
import { queryClient } from '@/shared/api/queryClient';
import { ThemeProvider, useAppTheme } from '@/theme/ThemeProvider';
import { AuthProvider } from '@/core/auth/AuthProvider';
import { RootNavigator } from '@/navigation/RootNavigator';
import { navigationLightTheme, navigationDarkTheme } from '@/theme';

import { AppErrorBoundary } from '@/shared/components/AppErrorBoundary';

import { SyncStatusManager } from '@/modules/sync/state/SyncStatusManager';

import { FeedbackToast } from '@/shared/components/feedback/FeedbackToast';
import { useFeedbackPreferenceStore } from '@/core/feedback/FeedbackPreferenceStore';

function AppNavigation() {
  const { colorScheme } = useAppTheme();
  
  React.useEffect(() => {
    SyncStatusManager.initialize(queryClient);
    useFeedbackPreferenceStore.getState().initialize();
  }, []);

  return (
    <AppErrorBoundary>
      <FeedbackToast />
      <NavigationContainer theme={colorScheme === 'dark' ? navigationDarkTheme : navigationLightTheme}>
        <AuthProvider>
          <RootNavigator />
        </AuthProvider>
      </NavigationContainer>
    </AppErrorBoundary>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <SafeAreaProvider>
            <ThemeProvider>
              <AppNavigation />
            </ThemeProvider>
          </SafeAreaProvider>
        </QueryClientProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}
