import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

interface EntityHeaderProps {
  title: string;
  subtitle?: string;
  onEdit?: () => void;
  onDelete?: () => void;
  isDeleting?: boolean;
}

export function EntityHeader({ title, subtitle, onEdit, onDelete, isDeleting }: EntityHeaderProps) {
  const { theme } = useAppTheme();

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
        {subtitle && <Text style={[styles.subtitle, { color: theme.colors.text }]}>{subtitle}</Text>}
      </View>
      <View style={styles.actions}>
        {onEdit && (
          <TouchableOpacity style={[styles.iconButton, { backgroundColor: theme.colors.primary + '20' }]} onPress={onEdit}>
            <Ionicons name="pencil" size={20} color={theme.colors.primary} />
          </TouchableOpacity>
        )}
        {onDelete && (
          <TouchableOpacity 
            style={[styles.iconButton, { backgroundColor: theme.colors.danger + '20', marginLeft: 8 }]} 
            onPress={onDelete}
            disabled={isDeleting}
          >
            <Ionicons name="trash" size={20} color={theme.colors.danger} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  textContainer: { flex: 1, paddingRight: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 16, opacity: 0.7, marginTop: 4 },
  actions: { flexDirection: 'row' },
  iconButton: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' }
});
