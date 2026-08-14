import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { SearchResult } from '../../../modules/search/types';
import { NavigationResolver } from '../../../modules/search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { HighlightText } from './HighlightText';

interface SearchResultCardProps {
  result: SearchResult;
  onPressPreview?: (result: SearchResult) => void;
}

export function SearchResultCard({ result, onPressPreview }: SearchResultCardProps) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  
  const { preview, icon, color, navigation: navMeta } = (result.metadata as any);
  const title = preview?.title || (result as any).title;
  const subtitle = preview?.subtitle || (result as any).subtitle;
  const thumbnail = preview?.thumbnail || (result.metadata as any).previewImage;

  const handlePress = () => {
    NavigationResolver.navigate(navigation, navMeta);
  };

  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]} 
      onPress={handlePress}
      onLongPress={() => onPressPreview?.(result)}
    >
      {thumbnail ? (
        <Image source={{ uri: thumbnail }} style={styles.thumbnail} />
      ) : (
        <View style={[styles.iconContainer, { backgroundColor: (color || theme.colors.primary) + '20' }]}>
          <Ionicons name={(icon as any) || 'document'} size={24} color={color || theme.colors.primary} />
        </View>
      )}
      
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text }]} numberOfLines={1}>
          <HighlightText text={title} highlights={(result as any).highlights} field="title" />
        </Text>
        {subtitle && (
          <Text style={[styles.subtitle, { color: theme.colors.text + '90' }]} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
        {(result as any).previewSegment && (
          <Text style={[styles.preview, { color: theme.colors.text + '70' }]} numberOfLines={2}>
            {(result as any).previewSegment.before}
            <Text style={{ fontWeight: 'bold', color: theme.colors.text }}>{(result as any).previewSegment.match}</Text>
            {(result as any).previewSegment.after}
          </Text>
        )}
      </View>

      <TouchableOpacity onPress={() => onPressPreview?.(result)} style={styles.actionBtn}>
        <Ionicons name="ellipsis-vertical" size={20} color={theme.colors.text + '80'} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    marginVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center'
  },
  thumbnail: { width: 48, height: 48, borderRadius: 8, marginRight: 12 },
  iconContainer: { width: 48, height: 48, borderRadius: 8, marginRight: 12, justifyContent: 'center', alignItems: 'center' },
  content: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 2 },
  subtitle: { fontSize: 13, marginBottom: 4 },
  preview: { fontSize: 12, fontStyle: 'italic' },
  actionBtn: { padding: 4 }
});
