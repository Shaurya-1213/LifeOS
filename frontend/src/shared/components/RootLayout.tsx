import React from 'react';
import {
  View,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  RefreshControl,
  ViewStyle,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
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
  showBackButton?: boolean;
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
  showBackButton,
}: RootLayoutProps) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const canGoBack = showBackButton !== undefined ? showBackButton : navigation.canGoBack();

  const content = scrollable ? (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        padding: theme.spacing?.md || 16,
        paddingBottom: Math.max(insets.bottom + 120, 150),
      }}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View
      style={{
        flex: 1,
        padding: theme.spacing?.md || 16,
        paddingBottom: Math.max(insets.bottom + 120, 150),
      }}
    >
      {children}
    </View>
  );

  return (
    <SafeAreaView style={[{ flex: 1, backgroundColor: theme.colors.background }, style]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Top-Right Back Button (rendered when screen was pushed and can go back) */}
        {canGoBack && !headerSlot && (
          <View style={styles.topRightHeader}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}

        {headerSlot}
        {content}
        {footerSlot}
        {fabSlot && (
          <View
            style={{
              position: 'absolute',
              bottom: theme.spacing?.md || 16,
              right: theme.spacing?.md || 16,
            }}
          >
            {fabSlot}
          </View>
        )}

        {isLoading && (
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.3)',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 999,
            }}
          >
            <View
              style={{
                padding: 20,
                backgroundColor: theme.colors.card,
                borderRadius: 8,
              }}
            >
              <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topRightHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
    zIndex: 10,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
