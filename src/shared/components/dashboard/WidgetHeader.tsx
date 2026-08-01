import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

interface WidgetHeaderProps {
  title: string;
  subtitle?: string;
  icon?: string;
  color?: string;
  onPin?: () => void;
  onCollapse?: () => void;
}

export function WidgetHeader({ title, subtitle, icon, color, onPin, onCollapse }: WidgetHeaderProps) {
  const { theme } = useAppTheme();
  
  return (
    <View style={styles.header}>
      <View style={styles.titleContainer}>
        {icon && (
          <View style={[styles.iconBox, { backgroundColor: (color || theme.colors.primary) + '20' }]}>
            <Ionicons name={icon as any} size={20} color={color || theme.colors.primary} />
          </View>
        )}
        <View>
          <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
          {subtitle && <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>{subtitle}</Text>}
        </View>
      </View>
      
      <View style={styles.actions}>
        {onPin && (
          <TouchableOpacity style={styles.actionBtn} onPress={onPin}>
            <Ionicons name="pin-outline" size={18} color={theme.colors.text + '80'} />
          </TouchableOpacity>
        )}
        {onCollapse && (
          <TouchableOpacity style={styles.actionBtn} onPress={onCollapse}>
            <Ionicons name="chevron-up" size={18} color={theme.colors.text + '80'} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  titleContainer: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  title: { fontSize: 16, fontWeight: 'bold' },
  subtitle: { fontSize: 12, marginTop: 2 },
  actions: { flexDirection: 'row' },
  actionBtn: { padding: 4, marginLeft: 8 }
});
