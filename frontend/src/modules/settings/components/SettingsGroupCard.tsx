import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface SettingsOptionItem {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  onPress?: () => void;
}

interface SettingsGroupCardProps {
  items: SettingsOptionItem[];
}

export function SettingsGroupCard({ items }: SettingsGroupCardProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Account & Settings</Text>

      <View style={styles.card}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.row, isLast && styles.rowLast]}
              onPress={item.onPress}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={`${item.title}: ${item.subtitle}`}
            >
              {/* Left: Icon Container */}
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: item.color + '18', borderColor: item.color + '38' },
                ]}
              >
                <Ionicons name={item.icon} size={20} color={item.color} />
              </View>

              {/* Middle: Title & Subtitle */}
              <View style={styles.textWrapper}>
                <Text style={styles.rowTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.rowSubtitle} numberOfLines={1}>
                  {item.subtitle}
                </Text>
              </View>

              {/* Right: Chevron */}
              <Ionicons
                name="chevron-forward"
                size={20}
                color="rgba(255, 255, 255, 0.35)"
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
    marginBottom: 12,
  },
  card: {
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 3,
  },
  rowSubtitle: {
    fontSize: 13,
    color: '#AEB6C7',
  },
});
