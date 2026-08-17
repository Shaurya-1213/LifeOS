import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/core/auth/AuthProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

interface SettingsRowProps {
  icon: string;
  label: string;
  onPress?: () => void;
  showChevron?: boolean;
  danger?: boolean;
  subtitle?: string;
}

function SettingsRow({ icon, label, onPress, showChevron = true, danger = false, subtitle }: SettingsRowProps) {
  const { theme } = useAppTheme();
  return (
    <TouchableOpacity 
      style={[styles.row, { borderBottomColor: theme.colors.border }]} 
      onPress={onPress}
      disabled={!onPress}
    >
      <Ionicons name={icon as any} size={22} color={danger ? theme.colors.danger : theme.colors.primary} />
      <View style={{ marginLeft: 16, flex: 1 }}>
        <Text style={[styles.rowLabel, { color: danger ? theme.colors.danger : theme.colors.text }]}>{label}</Text>
        {subtitle && <Text style={[styles.rowSubtitle, { color: theme.colors.text + '80' }]}>{subtitle}</Text>}
      </View>
      {showChevron && onPress && <Ionicons name="chevron-forward" size={18} color={theme.colors.text + '60'} />}
    </TouchableOpacity>
  );
}

export function SettingsScreen() {
  const { theme } = useAppTheme();
  const { logout } = useAuth();
  const navigation = useNavigation<any>();

  const handleLogout = () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => logout() }
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Settings</Text>
      </View>

      {/* Workspace Section */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text + '80' }]}>WORKSPACES</Text>
      <View style={[styles.section, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <SettingsRow 
          icon="briefcase-outline" 
          label="Workspace Settings" 
          subtitle="Manage active workspace details & members"
          onPress={() => navigation.navigate('WorkspaceSettingsScreen')} 
        />
        <SettingsRow 
          icon="add-circle-outline" 
          label="Create Workspace" 
          subtitle="Add a new shared or project workspace"
          onPress={() => navigation.navigate('WorkspaceCreateScreen')} 
        />
      </View>

      {/* Account Section */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text + '80' }]}>ACCOUNT</Text>
      <View style={[styles.section, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <SettingsRow icon="person-circle-outline" label="Profile" subtitle="Session & account information" showChevron={false} />
      </View>

      {/* Preferences Section */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text + '80' }]}>PREFERENCES</Text>
      <View style={[styles.section, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <SettingsRow 
          icon="color-palette-outline" 
          label="Personalization" 
          subtitle="Themes, layout preferences, domain affinities"
          onPress={() => navigation.navigate('PersonalizationDashboard')} 
        />
        <SettingsRow 
          icon="notifications-outline" 
          label="Notification Preferences" 
          subtitle="Coming in a future sprint"
          showChevron={false}
        />
      </View>

      {/* Security Section */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text + '80' }]}>SECURITY</Text>
      <View style={[styles.section, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <SettingsRow 
          icon="shield-checkmark-outline" 
          label="Security Settings" 
          subtitle="Password, sessions, 2FA — Coming soon"
          showChevron={false}
        />
      </View>

      {/* About Section */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text + '80' }]}>ABOUT</Text>
      <View style={[styles.section, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <SettingsRow icon="information-circle-outline" label="App Version" subtitle="v0.1.0-alpha" showChevron={false} />
      </View>

      {/* Logout */}
      <View style={[styles.section, { backgroundColor: theme.colors.card, borderColor: theme.colors.border, marginTop: 24 }]}>
        <SettingsRow 
          icon="log-out-outline" 
          label="Log Out" 
          onPress={handleLogout} 
          showChevron={false} 
          danger 
        />
      </View>

      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold' },
  sectionTitle: { fontSize: 12, fontWeight: '600', paddingHorizontal: 24, paddingTop: 24, paddingBottom: 8, letterSpacing: 1 },
  section: { borderRadius: 12, marginHorizontal: 16, borderWidth: 1, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: StyleSheet.hairlineWidth },
  rowLabel: { fontSize: 16, fontWeight: '500' },
  rowSubtitle: { fontSize: 12, marginTop: 2 }
});
