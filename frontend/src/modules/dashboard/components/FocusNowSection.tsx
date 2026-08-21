import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { usePersonalIntelligenceStore } from '@/core/intelligence/PersonalIntelligenceStore';

export function FocusNowSection() {
  const navigation = useNavigation<any>();
  const focusItems = usePersonalIntelligenceStore((s) => s.focusItems);
  const dailyPlan = usePersonalIntelligenceStore((s) => s.dailyPlan);

  const items = (focusItems && focusItems.length > 0)
    ? focusItems.slice(0, 3)
    : (dailyPlan?.items && dailyPlan.items.length > 0)
    ? dailyPlan.items.slice(0, 3)
    : [];

  if (items.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.titleWithIcon}>
          <Ionicons name="flash-outline" size={16} color="#818CF8" />
          <Text style={styles.title}>Focus Now</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('AssistantScreen')}
          accessibilityRole="button"
          accessibilityLabel="Ask LifeOS for AI Focus Plan"
        >
          <Text style={styles.actionLink}>AI Plan</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <TouchableOpacity
              key={item.id || index}
              style={[styles.itemRow, !isLast && styles.itemDivider]}
              onPress={() => navigation.navigate('ProductivityStack', { screen: 'PlannerScreen' })}
              activeOpacity={0.7}
            >
              <View style={styles.numberBadge}>
                <Text style={styles.numberText}>{index + 1}</Text>
              </View>
              <View style={styles.itemContent}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                {item.reason && (
                  <Text style={styles.itemReason} numberOfLines={1}>
                    {item.reason}
                  </Text>
                )}
              </View>
              <Ionicons name="chevron-forward" size={14} color="rgba(255, 255, 255, 0.4)" />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.2,
  },
  actionLink: {
    fontSize: 12,
    fontWeight: '600',
    color: '#818CF8',
  },
  card: {
    backgroundColor: 'rgba(99, 102, 241, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(129, 140, 248, 0.18)',
    borderRadius: 18,
    paddingVertical: 4,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  itemDivider: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  numberBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  numberText: {
    color: '#A5B4FC',
    fontSize: 11,
    fontWeight: '700',
  },
  itemContent: {
    flex: 1,
    paddingRight: 8,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  itemReason: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    marginTop: 2,
  },
});
