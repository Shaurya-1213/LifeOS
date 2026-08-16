import React, { useState, useMemo } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useProjects } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { IProject } from '../types';

export function ProjectListScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useProjects();
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!data) return [];
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((item: IProject) =>
      item.name.toLowerCase().includes(q) ||
      (item.status || '').toLowerCase().includes(q) ||
      (item.priority || '').toLowerCase().includes(q)
    );
  }, [data, search]);

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={filtered}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IProject) => item._id}
        emptyTitle="No Projects Found"
        emptySubtitle="Manage your initiatives, deliverables, and project timelines."
        emptyActionLabel="Add Project"
        onEmptyAction={() => navigation.navigate('AddEditProject')}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <View style={[styles.searchBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Ionicons name="search" size={20} color={theme.colors.text + '80'} />
              <TextInput
                style={[styles.searchInput, { color: theme.colors.text }]}
                placeholder="Search projects, status..."
                placeholderTextColor={theme.colors.text + '80'}
                value={search}
                onChangeText={setSearch}
              />
              {search.length > 0 && (
                <TouchableOpacity onPress={() => setSearch('')}>
                  <Ionicons name="close-circle" size={20} color={theme.colors.text + '80'} />
                </TouchableOpacity>
              )}
            </View>
            <TouchableOpacity
              style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
              onPress={() => navigation.navigate('AddEditProject')}
            >
              <Ionicons name="add" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
        }
        renderItem={(item: IProject) => (
          <EntityCard
            title={item.name}
            subtitle={[item.status, item.priority ? `Priority: ${item.priority}` : '', item.budget ? `$${item.budget}` : ''].filter(Boolean).join(' · ')}
            icon="rocket-outline"
            onPress={() => navigation.navigate('ProjectDetails', { id: item._id })}
            rightElement={
              item.favorite ? <Ionicons name="heart" size={20} color={theme.colors.primary} /> : undefined
            }
          />
        )}
      />
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  headerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, height: 44, marginRight: 12 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 16, height: 44 },
  addButton: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
});
