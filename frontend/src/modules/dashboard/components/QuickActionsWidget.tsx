import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function QuickActionsWidget() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();

  const actions = [
    { label: 'Add Memory', icon: 'image-outline', route: 'Memories', screen: 'AddEditMemory' },
    { label: 'Add Trip', icon: 'airplane-outline', route: 'Travel', screen: 'AddEditTrip' },
    { label: 'Add Vehicle', icon: 'car-outline', route: 'Vehicle', screen: 'AddEditVehicle' },
    { label: 'Add Person', icon: 'person-add-outline', route: 'Personal', screen: 'AddEditPerson' },
    { label: 'Add Payment', icon: 'card-outline', route: 'Finance', screen: 'AddEditPayment' },
    { label: 'Search', icon: 'search-outline', route: 'Search', screen: 'GlobalSearchHome' }
  ];

  return (
    <View style={styles.grid}>
      {actions.map((action, index) => (
        <TouchableOpacity 
          key={index} 
          style={[styles.actionBtn, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => navigation.navigate(action.route, { screen: action.screen })}
        >
          <Ionicons name={action.icon as any} size={24} color={theme.colors.primary} />
          <Text style={[styles.actionLabel, { color: theme.colors.text }]}>{action.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 16 },
  actionBtn: { width: '31%', padding: 12, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  actionLabel: { fontSize: 11, marginTop: 8, textAlign: 'center', fontWeight: '500' }
});
