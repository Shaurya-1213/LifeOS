import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  title: string;
  description: string;
  type: string;
  iconName: any;
  meta: string;
  onDismiss?: () => void;
}

export function IntelligenceCard({ title, description, type, iconName, meta, onDismiss }: Props) {
  const { theme } = useAppTheme();
  
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <Ionicons name={iconName} size={24} color={theme.colors.primary} />
        <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
        {onDismiss && (
          <TouchableOpacity onPress={onDismiss}>
            <Ionicons name="close" size={20} color={theme.colors.text + '80'} />
          </TouchableOpacity>
        )}
      </View>
      <Text style={[styles.description, { color: theme.colors.text + 'CC' }]}>{description}</Text>
      <View style={styles.footer}>
        <Text style={[styles.meta, { color: theme.colors.text + '80' }]}>{type}</Text>
        <Text style={[styles.meta, { color: theme.colors.text + '80' }]}>{meta}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  header: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: 'bold', marginLeft: 12, flex: 1 },
  description: { marginTop: 8 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  meta: { fontSize: 12 }
});
