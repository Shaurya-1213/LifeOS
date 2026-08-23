import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { IActivityItem } from '../api/activity.endpoints';
import { NavigationResolver } from '@/modules/search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';

interface ActivityCardProps {
  activity: IActivityItem;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();

  const getActionColor = () => {
    switch (activity.action) {
      case 'CREATE':
        return '#10B983'; // Green color
      case 'UPDATE':
        return '#3B82F6'; // Blue
      case 'DELETE':
        return '#EF4444'; // Red
      case 'ARCHIVE':
        return '#F59E0B'; // Amber
      case 'RESTORE':
        return '#8B5CF6'; // Purple
      case 'VIEW':
        return '#6B7280'; // Gray
      case 'COMPLETE':
        return '#10B981';
      default:
        return theme.colors.primary;
    }
  };

  const getActionIcon = (): any => {
    switch (activity.action) {
      case 'CREATE':
        return 'add-circle-outline';
      case 'UPDATE':
        return 'create-outline';
      case 'DELETE':
        return 'trash-outline';
      case 'ARCHIVE':
        return 'archive-outline';
      case 'RESTORE':
        return 'refresh-outline';
      case 'VIEW':
        return 'eye-outline';
      case 'COMPLETE':
        return 'checkmark-circle-outline';
      default:
        return 'time-outline';
    }
  };

  const handlePress = () => {
    if (activity.metadata?.navigation) {
      NavigationResolver.navigate(navigation, activity.metadata.navigation);
    } else if (activity.entityType && activity.entityId) {
      NavigationResolver.navigate(navigation, {
        entityType: activity.entityType,
        entityId: activity.entityId,
      });
    }
  };

  const timeString = new Date(activity.createdAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: getActionColor() + '20' }]}>
        <Ionicons name={getActionIcon()} size={20} color={getActionColor()} />
      </View>
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={[styles.domainBadge, { color: theme.colors.primary }]}>{activity.entityType}</Text>
          <Text style={[styles.time, { color: theme.colors.text + '60' }]}>{timeString}</Text>
        </View>
        <Text style={[styles.description, { color: theme.colors.text }]} numberOfLines={2}>
          {activity.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  domainBadge: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  time: {
    fontSize: 11,
  },
  description: {
    fontSize: 14,
    fontWeight: '500',
  },
});
