import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { useCollectionContext } from './CollectionProvider';
import { useAppTheme } from '@/theme/ThemeProvider';

export function CollectionToolbar() {
  const { state, setSearchQuery } = useCollectionContext();
  const { theme } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.border }]}>
      <TextInput
        style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.border }]}
        placeholder="Search..."
        placeholderTextColor={theme.colors.text + '80'}
        value={state.searchQuery}
        onChangeText={setSearchQuery}
      />
      {/* Filter and Sort buttons would go here */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, borderBottomWidth: 1 },
  input: { borderWidth: 1, borderRadius: 8, padding: 8, height: 40 }
});
