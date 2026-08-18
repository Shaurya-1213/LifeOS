import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

export const DOMAIN_FILTERS = [
  'All',
  'Travel',
  'Vehicle',
  'Personal',
  'Memory',
  'Food',
  'Entertainment',
  'Finance',
  'Documents',
  'Business',
  'Productivity',
];

export const ACTION_FILTERS = ['All', 'CREATE', 'UPDATE', 'VIEW', 'ARCHIVE', 'RESTORE', 'DELETE'];

interface ActivityFilterBarProps {
  selectedDomain: string;
  onSelectDomain: (domain: string) => void;
  selectedAction: string;
  onSelectAction: (action: string) => void;
}

export function ActivityFilterBar({
  selectedDomain,
  onSelectDomain,
  selectedAction,
  onSelectAction,
}: ActivityFilterBarProps) {
  const { theme } = useAppTheme();

  return (
    <View style={styles.container}>
      {/* Domain Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {DOMAIN_FILTERS.map((domain) => {
          const isSelected = selectedDomain === domain;
          return (
            <TouchableOpacity
              key={`domain-${domain}`}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
                  borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                },
              ]}
              onPress={() => onSelectDomain(domain)}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: isSelected ? '#FFFFFF' : theme.colors.text },
                ]}
              >
                {domain}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Action Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContentSub}>
        {ACTION_FILTERS.map((act) => {
          const isSelected = selectedAction === act;
          return (
            <TouchableOpacity
              key={`action-${act}`}
              style={[
                styles.chipSub,
                {
                  backgroundColor: isSelected ? theme.colors.primary + '20' : 'transparent',
                  borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                },
              ]}
              onPress={() => onSelectAction(act)}
            >
              <Text
                style={[
                  styles.chipSubText,
                  { color: isSelected ? theme.colors.primary : theme.colors.text + '80' },
                ]}
              >
                {act === 'All' ? 'All Actions' : act}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  scrollContentSub: {
    paddingHorizontal: 16,
    gap: 6,
    marginTop: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  chipSub: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
  },
  chipSubText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
