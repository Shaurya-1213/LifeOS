import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
// import BottomSheet from '@gorhom/bottom-sheet'; // Assuming existing bottom sheet architecture
import { SearchResult } from '../../../modules/search/types';
import { Ionicons } from '@expo/vector-icons';
import { NavigationResolver } from '../../../modules/search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';

interface PreviewBottomSheetProps {
  result: SearchResult | null;
  onClose: () => void;
}

export function PreviewBottomSheet({ result, onClose }: PreviewBottomSheetProps) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();

  if (!result) return null;

  const handleOpen = () => {
    onClose();
    NavigationResolver.navigate(navigation as any, (result.metadata as any).navigation);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>{(result.metadata as any).displayTitle}</Text>
      <Text style={[styles.subtitle, { color: theme.colors.text + '90' }]}>{(result.metadata as any).entityType}</Text>
      
      <View style={styles.actions}>
        <TouchableOpacity style={[styles.btn, { backgroundColor: theme.colors.primary }]} onPress={handleOpen}>
          <Text style={styles.btnText}>Open</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: theme.colors.background }]}>
          <Ionicons name={(result.metadata as any).favorite ? "heart" : "heart-outline"} size={24} color={theme.colors.text} />
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: theme.colors.background }]}>
          <Ionicons name="share-outline" size={24} color={theme.colors.text} />
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
        <Text style={{ color: theme.colors.primary }}>Close Preview</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  // Simplified fixed absolute view to mock a bottom sheet for this architecture
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    borderTopWidth: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { fontSize: 14, marginBottom: 24 },
  actions: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  btn: { flex: 1, padding: 14, borderRadius: 12, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: '600', fontSize: 16 },
  iconBtn: { padding: 14, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  closeBtn: { alignItems: 'center', padding: 8 }
});
