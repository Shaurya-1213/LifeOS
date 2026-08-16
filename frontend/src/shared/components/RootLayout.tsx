import React from 'react';
import { View, KeyboardAvoidingView, ScrollView, Platform, RefreshControl, ViewStyle, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme/ThemeProvider';

interface RootLayoutProps {
  children: React.ReactNode;
  scrollable?: boolean;
  onRefresh?: () => void;
  refreshing?: boolean;
  isLoading?: boolean;
  headerSlot?: React.ReactNode;
  footerSlot?: React.ReactNode;
  fabSlot?: React.ReactNode;
  style?: ViewStyle;
}

export function RootLayout({
  children,
  scrollable = false,
  onRefresh,
  refreshing = false,
  isLoading = false,
  headerSlot,
  footerSlot,
  fabSlot,
  style,
}: RootLayoutProps) {
  const { theme } = useAppTheme();

  const content = scrollable ? (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1, padding: theme.spacing?.md || 16 }}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
    >
      {children}
    </ScrollView>
  ) : (
    <View style={{ flex: 1, padding: theme.spacing?.md || 16 }}>{children}</View>
  );

  return (
    <SafeAreaView style={[{ flex: 1, backgroundColor: theme.colors.background }, style]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {headerSlot}
        {content}
        {footerSlot}
        {fabSlot && (
          <View style={{ position: 'absolute', bottom: theme.spacing?.md || 16, right: theme.spacing?.md || 16 }}>
            {fabSlot}
          </View>
        )}
        
        {isLoading && (
          <View style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.3)',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 999,
          }}>
            <View style={{ padding: 20, backgroundColor: theme.colors.card, borderRadius: 8 }}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
