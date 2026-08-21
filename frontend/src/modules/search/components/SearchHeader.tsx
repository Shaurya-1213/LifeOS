import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SearchHeaderProps {
  query: string;
  onChangeQuery: (text: string) => void;
  onClear: () => void;
  onFocus?: () => void;
  onSubmit?: () => void;
}

export function SearchHeader({
  query,
  onChangeQuery,
  onClear,
  onFocus,
  onSubmit,
}: SearchHeaderProps) {
  return (
    <View style={styles.container}>
      {/* Top Titles */}
      <View style={styles.titleWrapper}>
        <Text style={styles.title}>Search</Text>
        <Text style={styles.subtitle}>Find anything in LifeOS</Text>
      </View>

      {/* Illuminated Search Input Field */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={24} color="#AEB6C7" style={styles.searchIcon} />

        <TextInput
          style={styles.input}
          placeholder="Search LifeOS..."
          placeholderTextColor="#AEB6C7"
          value={query}
          onChangeText={onChangeQuery}
          onFocus={onFocus}
          onSubmitEditing={onSubmit}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          selectionColor="#818CF8"
        />

        <TouchableOpacity
          style={styles.clearBtn}
          onPress={onClear}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Clear search input"
        >
          <Ionicons name="close" size={20} color="#AEB6C7" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    marginBottom: 20,
  },
  titleWrapper: {
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 16,
    color: '#AEB6C7',
    marginTop: 4,
  },
  searchBar: {
    height: 60,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.045)',
    borderWidth: 1.5,
    borderColor: 'rgba(99, 102, 241, 0.45)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  searchIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 17,
    height: '100%',
    fontWeight: '400',
  },
  clearBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});
