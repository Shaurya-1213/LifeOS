import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function QuickActionsWidget() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();

  const actions = [
    { label: 'Add Memory', icon: 'image-outline', stack: 'MemoriesStack', screen: 'AddEditMemory' },
    { label: 'Add Trip', icon: 'airplane-outline', stack: 'TravelStack', screen: 'AddEditTrip' },
    { label: 'Add Vehicle', icon: 'car-outline', stack: 'VehicleStack', screen: 'AddEditVehicle' },
    { label: 'Add Person', icon: 'person-add-outline', stack: 'PersonalStack', screen: 'AddEditPerson' },
    { label: 'Add Payment', icon: 'card-outline', stack: undefined, screen: 'AddEditPayment' },
    { label: 'Search', icon: 'search-outline', stack: 'SearchStack', screen: 'GlobalSearchHome' },
  ];

  const handlePress = (action: typeof actions[0]) => {
    if (action.stack) {
      navigation.navigate(action.stack, { screen: action.screen });
    } else {
      navigation.navigate(action.screen);
    }
  };

  return (
    <View style={styles.grid}>
      {actions.map((action, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.actionBtn, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => handlePress(action)}
          activeOpacity={0.7}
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
  actionLabel: { fontSize: 11, marginTop: 8, textAlign: 'center', fontWeight: '500' },
});
