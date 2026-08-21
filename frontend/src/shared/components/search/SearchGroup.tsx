import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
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
  
  const opacityAnim = useRef(new Animated.Value(defaultExpanded ? 1 : 0)).current;

  const toggleExpand = () => {
    const nextState = !expanded;
    setExpanded(nextState);
    Animated.timing(opacityAnim, {
      toValue: nextState ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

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
        <Animated.View style={{ opacity: opacityAnim }}>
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
