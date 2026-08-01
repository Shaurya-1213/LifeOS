import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/ThemeProvider';
import { IPerson } from '@/modules/personal/types';

interface PersonCardProps {
  person: IPerson;
  onPress: () => void;
}

export function PersonCard({ person, onPress }: PersonCardProps) {
  const { theme } = useAppTheme();
  
  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]} 
      onPress={onPress}
    >
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{person.firstName[0]}</Text>
        </View>
        <View style={styles.info}>
          <Text style={[styles.name, { color: theme.colors.text }]}>
            {person.firstName} {person.lastName}
          </Text>
          {person.relationship && (
            <Text style={[styles.subtext, { color: theme.colors.text + '80' }]}>
              {person.relationship}
            </Text>
          )}
        </View>
        <MaterialIcons name="chevron-right" size={24} color={theme.colors.text + '80'} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#007AFF20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtext: {
    fontSize: 14,
  },
});
