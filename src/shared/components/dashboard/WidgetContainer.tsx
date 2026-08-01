import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

interface WidgetContainerProps {
  children: React.ReactNode;
}

export function WidgetContainer({ children }: WidgetContainerProps) {
  const { theme } = useAppTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginVertical: 8,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  }
});
