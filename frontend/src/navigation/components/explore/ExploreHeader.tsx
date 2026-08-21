import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function ExploreHeader() {
  const navigation = useNavigation<any>();

  const handleSearchPress = () => {
    const rootNav = navigation.getParent() || navigation;
    try {
      rootNav.navigate('SearchStack', { screen: 'GlobalSearchHome' });
    } catch {
      navigation.navigate('SearchStack', { screen: 'GlobalSearchHome' });
    }
  };

  const handleBackPress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      const rootNav = navigation.getParent() || navigation;
      try {
        rootNav.navigate('HomeTab');
      } catch {
        navigation.navigate('HomeTab');
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Title & Subtitle with Top Right Back Button */}
      <View style={styles.headerRow}>
        <View style={styles.titleWrapper}>
          <Text style={styles.title}>Explore</Text>
          <Text style={styles.subtitle}>Discover everything in LifeOS</Text>
        </View>

        {/* Top Right Corner Back / Dismiss Button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={handleBackPress}
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityLabel="Go back to Home"
        >
          <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Search Bar Trigger */}
      <TouchableOpacity
        style={styles.searchBar}
        onPress={handleSearchPress}
        activeOpacity={0.75}
        accessibilityRole="button"
        accessibilityLabel="Search LifeOS"
      >
        <Ionicons name="search" size={22} color="#AEB6C7" style={styles.searchIcon} />
        <Text style={styles.searchPlaceholder}>Search LifeOS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    marginBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  titleWrapper: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 16.5,
    color: '#AEB6C7',
    marginTop: 4,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  searchBar: {
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(15, 20, 30, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchPlaceholder: {
    fontSize: 16,
    color: '#AEB6C7',
    fontWeight: '400',
  },
});
