import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

interface HighlightRange {
  start: number;
  end: number;
  field: string;
  matchedText: string;
}

interface HighlightTextProps {
  text: string;
  highlights?: HighlightRange[];
  field?: string; // If provided, only use highlights matching this field
}

export function HighlightText({ text, highlights, field }: HighlightTextProps) {
  const { theme } = useAppTheme();

  if (!highlights || highlights.length === 0 || !text) {
    return <Text>{text}</Text>;
  }

  const activeHighlights = field ? highlights.filter(h => h.field === field) : highlights;
  if (activeHighlights.length === 0) return <Text>{text}</Text>;

  // Simple rendering logic for highlights
  // In a robust implementation, this needs to merge overlapping ranges and split the string properly
  // For now, we will highlight the first matched range as a simplified implementation
  
  const h = activeHighlights[0];
  if (h.start < 0 || h.end > text.length || h.start >= h.end) return <Text>{text}</Text>;

  const before = text.substring(0, h.start);
  const match = text.substring(h.start, h.end);
  const after = text.substring(h.end);

  return (
    <Text>
      {before}
      <Text style={{ backgroundColor: theme.colors.primary + '40', fontWeight: 'bold' }}>{match}</Text>
      {after}
    </Text>
  );
}
