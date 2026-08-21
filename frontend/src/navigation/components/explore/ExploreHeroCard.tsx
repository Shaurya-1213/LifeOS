import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg';

export function ExploreHeroCard() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Cosmic Background Radial Glow */}
        <Svg style={StyleSheet.absoluteFillObject} width="100%" height="100%">
          <Defs>
            <RadialGradient
              id="cosmicGlow"
              cx="25%"
              cy="50%"
              rx="60%"
              ry="70%"
              fx="25%"
              fy="50%"
              gradientUnits="userSpaceOnUse"
            >
              <Stop offset="0%" stopColor="#312E81" stopOpacity="0.45" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.25" />
              <Stop offset="100%" stopColor="#0B0F19" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#cosmicGlow)" />
        </Svg>

        {/* Left: Large Circular Compass Badge */}
        <View style={styles.iconBadge}>
          <View style={styles.iconGlowRing}>
            <Ionicons name="compass" size={38} color="#818CF8" />
          </View>
        </View>

        {/* Center: Title & Subtitle */}
        <View style={styles.textWrapper}>
          <Text style={styles.title} numberOfLines={1}>
            Explore your LifeOS
          </Text>
          <Text style={styles.subtitle} numberOfLines={2}>
            Everything you can do,{'\n'}in one place.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 26,
  },
  card: {
    height: 148,
    borderRadius: 20,
    backgroundColor: 'rgba(12, 17, 27, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.32)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    overflow: 'hidden',
  },
  iconBadge: {
    marginRight: 16,
  },
  iconGlowRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#0E1424',
    borderWidth: 2,
    borderColor: 'rgba(129, 140, 248, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13.5,
    color: '#AEB6C7',
    lineHeight: 19,
  },
});
