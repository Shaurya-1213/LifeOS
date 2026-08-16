import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { SectionHeader } from '../components/SectionHeader';

export function CalendarScreen() {
  const { theme } = useAppTheme();

  return (
    <RootLayout scrollable>
      <SectionHeader title="Calendar" />
      <View style={styles.container}>
        <Text style={[styles.placeholder, { color: theme.colors.text }]}>
          Calendar aggregation view will be rendered here.
        </Text>
      </View>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 400,
    paddingHorizontal: 16,
  },
  placeholder: {
    fontSize: 16,
    opacity: 0.7,
  }
});
