import React, { useState, useMemo } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useMeetings } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { IMeeting } from '../types';

export function MeetingCalendarScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useMeetings();
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!data) return [];
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((item: IMeeting) =>
      item.title.toLowerCase().includes(q) ||
      (item.location || '').toLowerCase().includes(q) ||
      (item.agenda || '').toLowerCase().includes(q)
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
        keyExtractor={(item: IMeeting) => item._id}
        emptyTitle="No Meetings Scheduled"
        emptySubtitle="Track meeting agendas, minutes, action items, and participants."
        emptyActionLabel="Schedule Meeting"
        onEmptyAction={() => navigation.navigate('AddEditMeeting')}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <View style={[styles.searchBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Ionicons name="search" size={20} color={theme.colors.text + '80'} />
              <TextInput
                style={[styles.searchInput, { color: theme.colors.text }]}
                placeholder="Search meetings, agendas..."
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
              onPress={() => navigation.navigate('AddEditMeeting')}
            >
              <Ionicons name="add" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
        }
        renderItem={(item: IMeeting) => (
          <EntityCard
            title={item.title}
            subtitle={[
              item.meetingDate ? new Date(item.meetingDate).toLocaleString() : '',
              item.meetingType,
              item.location,
            ].filter(Boolean).join(' · ')}
            icon="calendar-outline"
            onPress={() => navigation.navigate('MeetingDetails', { id: item._id })}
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
