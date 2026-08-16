import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useMemoryDashboard } from '../api/hooks';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function MemoryDashboardScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: dashboard, isLoading, error } = useMemoryDashboard();

  if (isLoading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  if (error || !dashboard) return <View style={styles.center}><Text>Error loading memory dashboard</Text></View>;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.header, { color: theme.colors.text }]}>Memories</Text>

      <View style={styles.statsGrid}>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.journalStreak}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Journal Streak</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.recentMemories.length}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>New Memories</Text>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Recent Memories</Text>
      {dashboard.recentMemories.map(memory => (
        <TouchableOpacity 
          key={memory._id} 
          style={[styles.listItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => navigation.navigate('MemoryDetails', { id: memory._id })}
        >
          <MaterialIcons name="photo-album" size={24} color={theme.colors.primary} style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{memory.title}</Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>{new Date(memory.date).toLocaleDateString()}</Text>
          </View>
        </TouchableOpacity>
      ))}

      <View style={styles.navGrid}>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('MemoryList')}>
          <Text style={styles.navBtnText}>All Memories</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('JournalDashboard')}>
          <Text style={styles.navBtnText}>Journal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('AchievementList')}>
          <Text style={styles.navBtnText}>Achievements</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('QuotesLibrary')}>
          <Text style={styles.navBtnText}>Quotes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  statCard: { width: '48%', padding: 16, borderRadius: 12, borderWidth: 1, alignItems: 'center' },
  statValue: { fontSize: 32, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 14 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  listItem: { padding: 16, borderRadius: 12, borderWidth: 1, flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  navGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 24, paddingBottom: 40 },
  navBtn: { width: '48%', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  navBtnText: { color: '#FFF', fontWeight: 'bold' }
});
