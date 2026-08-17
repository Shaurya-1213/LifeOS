import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NavigationResolver } from '@/modules/search/navigation/NavigationResolver';

export interface GraphConnectionItem {
  id: string;
  name: string;
  type: string;
  relationship?: string;
  navigation?: any;
}

interface Props {
  connection: GraphConnectionItem;
}

export function GraphConnectionCard({ connection }: Props) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();

  const handlePress = () => {
    if (connection.navigation) {
      NavigationResolver.navigate(navigation, connection.navigation);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
      onPress={handlePress}
      disabled={!connection.navigation}
      activeOpacity={0.7}
    >
      <View style={styles.left}>
        <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
          <Ionicons name="link" size={16} color={theme.colors.primary} />
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: theme.colors.text }]}>{connection.name}</Text>
          <Text style={[styles.type, { color: theme.colors.text + '80' }]}>
            {connection.relationship ? `${connection.relationship} • ${connection.type}` : connection.type}
          </Text>
        </View>
      </View>
      {connection.navigation && (
        <Ionicons name="chevron-forward" size={16} color={theme.colors.text + '60'} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  left: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconContainer: { width: 32, height: 32, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  textContainer: { flex: 1 },
  title: { fontSize: 14, fontWeight: '600', marginBottom: 2 },
  type: { fontSize: 12 },
});
