import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

interface SearchFilterChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function SearchFilterChip({ label, selected, onPress }: SearchFilterChipProps) {
  const { theme } = useAppTheme();

  return (
    <TouchableOpacity 
      style={[
        styles.chip, 
        { 
          backgroundColor: selected ? theme.colors.primary : theme.colors.card,
          borderColor: selected ? theme.colors.primary : theme.colors.border
        }
      ]} 
      onPress={onPress}
    >
      <Text style={[styles.label, { color: selected ? 'white' : theme.colors.text }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  label: { fontSize: 14, fontWeight: '500' }
});
