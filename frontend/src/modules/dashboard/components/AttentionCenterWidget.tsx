import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useSystemStatusStore } from '@/core/system/SystemStatusStore';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export function AttentionCenterWidget() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const {
    pendingConflictsCount,
    failedAutomationsCount,
    deadLetterCount,
    pendingConfirmationsCount,
  } = useSystemStatusStore();

  const totalAttentionItems =
    pendingConflictsCount + failedAutomationsCount + deadLetterCount + pendingConfirmationsCount;

  if (totalAttentionItems === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.healthyRow}>
          <Ionicons name="checkmark-circle" size={20} color="#10B981" />
          <Text style={[styles.healthyText, { color: theme.colors.text }]}>
            All Systems Operational · No Attention Required
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: '#F59E0B' }]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Ionicons name="warning" size={18} color="#F59E0B" />
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Attention Center ({totalAttentionItems})
          </Text>
        </View>
      </View>

      <View style={styles.itemList}>
        {deadLetterCount > 0 && (
          <TouchableOpacity
            style={[styles.itemCard, { backgroundColor: '#EF444415' }]}
            onPress={() => navigation.navigate('Workflows')}
            activeOpacity={0.7}
          >
            <Ionicons name="alert-circle" size={18} color="#EF4444" />
            <Text style={[styles.itemText, { color: '#EF4444' }]}>
              {deadLetterCount} Dead-Letter automation execution{deadLetterCount > 1 ? 's' : ''} require recovery
            </Text>
            <Ionicons name="chevron-forward" size={16} color="#EF4444" />
          </TouchableOpacity>
        )}

        {pendingConflictsCount > 0 && (
          <TouchableOpacity
            style={[styles.itemCard, { backgroundColor: '#F59E0B15' }]}
            onPress={() => navigation.navigate('Sync')}
            activeOpacity={0.7}
          >
            <Ionicons name="git-compare" size={18} color="#F59E0B" />
            <Text style={[styles.itemText, { color: '#F59E0B' }]}>
              {pendingConflictsCount} Sync conflict{pendingConflictsCount > 1 ? 's' : ''} awaiting review
            </Text>
            <Ionicons name="chevron-forward" size={16} color="#F59E0B" />
          </TouchableOpacity>
        )}

        {pendingConfirmationsCount > 0 && (
          <TouchableOpacity
            style={[styles.itemCard, { backgroundColor: '#3B82F615' }]}
            onPress={() => navigation.navigate('Workflows')}
            activeOpacity={0.7}
          >
            <Ionicons name="shield-checkmark" size={18} color="#3B82F6" />
            <Text style={[styles.itemText, { color: '#3B82F6' }]}>
              {pendingConfirmationsCount} Automation confirmation{pendingConfirmationsCount > 1 ? 's' : ''} pending
            </Text>
            <Ionicons name="chevron-forward" size={16} color="#3B82F6" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginVertical: 8,
  },
  header: {
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  healthyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  healthyText: {
    fontSize: 13,
    fontWeight: '500',
  },
  itemList: {
    gap: 8,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 10,
    gap: 8,
  },
  itemText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
  },
});
