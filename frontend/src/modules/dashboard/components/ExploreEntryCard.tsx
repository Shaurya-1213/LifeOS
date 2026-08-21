import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function ExploreEntryCard() {
  const navigation = useNavigation<any>();

  const handlePress = () => {
    const rootNav = navigation.getParent() || navigation;
    try {
      rootNav.navigate('ExploreStack');
    } catch {
      navigation.navigate('ExploreStack');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.card}
        onPress={handlePress}
        activeOpacity={0.75}
        accessibilityRole="button"
        accessibilityLabel="Explore LifeOS: Discover everything across your personal OS"
      >
        {/* Left: Circular Glass Icon Container */}
        <View style={styles.iconCircle}>
          <Ionicons name="compass-outline" size={24} color="#818CF8" />
        </View>

        {/* Center: Title & Subtitle */}
        <View style={styles.textWrapper}>
          <Text style={styles.title} numberOfLines={1}>
            Explore LifeOS
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            Discover everything across your personal OS
          </Text>
        </View>

        {/* Right: Chevron */}
        <Ionicons
          name="chevron-forward"
          size={20}
          color="rgba(255, 255, 255, 0.4)"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  card: {
    height: 78,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.28)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(99, 102, 241, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(129, 140, 248, 0.32)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 12.5,
    color: '#AEB6C7',
    marginTop: 2,
  },
});
