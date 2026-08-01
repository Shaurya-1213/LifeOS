import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';
import { SearchResult } from '../../../modules/search/types';
import { SearchResultCard } from './SearchResultCard';

interface SearchGroupProps {
  name: string;
  results: SearchResult[];
  onPressPreview?: (result: SearchResult) => void;
  defaultExpanded?: boolean;
}

export function SearchGroup({ name, results, onPressPreview, defaultExpanded = true }: SearchGroupProps) {
  const { theme } = useAppTheme();
  const [expanded, setExpanded] = useState(defaultExpanded);
  
  const heightValue = useSharedValue(defaultExpanded ? 1 : 0);

  const toggleExpand = () => {
    setExpanded(!expanded);
    heightValue.value = withTiming(expanded ? 0 : 1, { duration: 300 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: heightValue.value,
    transform: [{ scaleY: heightValue.value }],
    display: heightValue.value === 0 ? 'none' : 'flex'
  }));

  if (!results || results.length === 0) return null;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={toggleExpand}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          {name} <Text style={{ color: theme.colors.text + '60' }}>({results.length})</Text>
        </Text>
        <Ionicons name={expanded ? "chevron-up" : "chevron-down"} size={20} color={theme.colors.text + '80'} />
      </TouchableOpacity>
      
      {expanded && (
        <Animated.View style={animatedStyle}>
          {results.map((result) => (
            <SearchResultCard 
              key={result.id} 
              result={result} 
              onPressPreview={onPressPreview} 
            />
          ))}
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, paddingHorizontal: 4 },
  title: { fontSize: 16, fontWeight: 'bold' }
});
