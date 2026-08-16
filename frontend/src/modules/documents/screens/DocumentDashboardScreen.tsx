import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useDocumentDashboard } from '../api/hooks';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function DocumentDashboardScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: dashboard, isLoading, error } = useDocumentDashboard();

  if (isLoading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  if (error || !dashboard) return <View style={styles.center}><Text>Error loading dashboard</Text></View>;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.header, { color: theme.colors.text }]}>Document Vault</Text>

      <View style={styles.statsGrid}>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.recent.length}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Total Docs</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.ocrStatus.completed}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>OCR Processed</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.danger || '#f44336' }]}>{dashboard.expired.length}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Expired</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.warning || '#ff9800' }]}>{dashboard.expiring.length}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Expiring Soon</Text>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Recently Uploaded</Text>
      {dashboard.recentlyUploaded.map(doc => (
        <TouchableOpacity 
          key={doc._id} 
          style={[styles.listItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => navigation.navigate('DocumentDetails', { id: doc._id })}
        >
          <MaterialIcons name="description" size={24} color={theme.colors.primary} style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{doc.title}</Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>{doc.documentType}</Text>
          </View>
        </TouchableOpacity>
      ))}

      <View style={styles.navGrid}>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('DocumentList')}>
          <Text style={styles.navBtnText}>All Documents</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('UploadDocument')}>
          <Text style={styles.navBtnText}>Upload New</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('ExpiryCenter')}>
          <Text style={styles.navBtnText}>Expiry Center</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('DocumentAnalytics')}>
          <Text style={styles.navBtnText}>Analytics</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 24 },
  statCard: { width: '48%', padding: 16, borderRadius: 12, borderWidth: 1, alignItems: 'center', marginBottom: 12 },
  statValue: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 12 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  listItem: { padding: 16, borderRadius: 12, borderWidth: 1, flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  navGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 12, paddingBottom: 40 },
  navBtn: { width: '48%', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  navBtnText: { color: '#FFF', fontWeight: 'bold' }
});
