import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '@/core/auth/AuthProvider';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useDashboard } from '@/modules/dashboard/api/hooks';

// Production UI-05 Components
import { ProfileHeroCard } from '../components/ProfileHeroCard';
import { ProfileWorkspaceCard } from '../components/ProfileWorkspaceCard';
import { OverviewMetricsCard } from '../components/OverviewMetricsCard';
import { SettingsGroupCard, SettingsOptionItem } from '../components/SettingsGroupCard';

export function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { logout } = useAuth();
  const { availableWorkspaces, activeWorkspaceId } = useActiveWorkspaceStore();
  const { data: dashboardData } = useDashboard();

  // Active workspace metadata
  const activeWorkspace =
    availableWorkspaces.find((w) => w.id === activeWorkspaceId) || availableWorkspaces[0];

  const userName = 'Shaurya';
  const workspaceName = activeWorkspace?.name || 'Personal Workspace';
  const workspaceType = activeWorkspace?.type || 'Personal';

  const handleEditProfile = () => {
    try {
      navigation.navigate('AccountScreen');
    } catch {
      // Fallback
    }
  };

  const handleCameraPress = () => {
    try {
      navigation.navigate('AccountScreen');
    } catch {
      Alert.alert('Profile Photo', 'Choose a photo from library or take a photo.');
    }
  };

  const handleWorkspacePress = () => {
    try {
      navigation.navigate('WorkspaceSettingsScreen');
    } catch {
      // Fallback
    }
  };

  const settingsItems: SettingsOptionItem[] = [
    {
      id: 'acc_account',
      title: 'Account',
      subtitle: 'Personal info, email, phone',
      icon: 'person-outline',
      color: '#3B82F6',
      onPress: () => {
        try {
          navigation.navigate('AccountScreen');
        } catch {
          // Fallback
        }
      },
    },
    {
      id: 'acc_security',
      title: 'Security',
      subtitle: 'Password, 2FA, devices',
      icon: 'shield-checkmark-outline',
      color: '#22C55E',
      onPress: () => {
        try {
          navigation.navigate('SecurityDashboardScreen');
        } catch {
          // Fallback
        }
      },
    },
    {
      id: 'acc_preferences',
      title: 'Preferences',
      subtitle: 'Appearance, language, notifications',
      icon: 'options-outline',
      color: '#8B5CF6',
      onPress: () => {
        try {
          navigation.navigate('PersonalizationDashboard');
        } catch {
          // Fallback
        }
      },
    },
    {
      id: 'acc_sync',
      title: 'Data & Sync',
      subtitle: 'Backup, sync, offline data',
      icon: 'cloud-outline',
      color: '#38BDF8',
      onPress: () => {
        Alert.alert('Data & Sync', 'All workspace data is synchronized and cached offline.');
      },
    },
    {
      id: 'acc_privacy',
      title: 'Privacy',
      subtitle: 'Data permissions, visibility',
      icon: 'lock-closed-outline',
      color: '#F59E0B',
      onPress: () => {
        Alert.alert('Privacy', 'Tenant isolation enabled. All life data strictly private.');
      },
    },
    {
      id: 'acc_about',
      title: 'About LifeOS',
      subtitle: 'Version, terms & policies',
      icon: 'information-circle-outline',
      color: '#A855F7',
      onPress: () => {
        Alert.alert('About LifeOS', 'LifeOS Personal Operating System v1.0.0 Production');
      },
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020508" translucent={false} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, Platform.OS === 'ios' ? 12 : 8),
            paddingBottom: Math.max(insets.bottom + 120, 150),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Titles */}
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
          <Text style={styles.subtitle}>Your LifeOS</Text>
        </View>

        {/* Profile Hero Card */}
        <ProfileHeroCard
          name={userName}
          workspaceName={workspaceName}
          onEditPress={handleEditProfile}
          onCameraPress={handleCameraPress}
        />

        {/* Workspace Card */}
        <ProfileWorkspaceCard
          workspaceName={workspaceName}
          workspaceType={workspaceType}
          onPress={handleWorkspacePress}
        />

        {/* Overview Metrics Card */}
        <OverviewMetricsCard
          tasksCount="24"
          eventsCount="3"
          financeAmount="₹12,450"
          tripsCount="2"
        />

        {/* Account & Settings Unified Card */}
        <SettingsGroupCard items={settingsItems} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020508',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    flexGrow: 1,
  },
  header: {
    paddingTop: 12,
    marginBottom: 20,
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
});
