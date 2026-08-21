import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, {
  Path,
  Defs,
  LinearGradient as SvgLinearGradient,
  RadialGradient,
  Stop,
  Circle,
} from 'react-native-svg';

export function AssistantEmptyGraphic() {
  return (
    <View style={styles.container}>
      {/* SVG Central Glow & Sparkle Graphic */}
      <View style={styles.graphicContainer}>
        <Svg width={160} height={160} viewBox="0 0 160 160">
          <Defs>
            <RadialGradient id="ambientGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#6366F1" stopOpacity="0.25" />
              <Stop offset="70%" stopColor="#3B82F6" stopOpacity="0.08" />
              <Stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </RadialGradient>

            <SvgLinearGradient id="mainStarGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#818CF8" />
              <Stop offset="50%" stopColor="#6366F1" />
              <Stop offset="100%" stopColor="#3B82F6" />
            </SvgLinearGradient>

            <SvgLinearGradient id="accentStarGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#A5B4FC" />
              <Stop offset="100%" stopColor="#60A5FA" />
            </SvgLinearGradient>
          </Defs>

          {/* Ambient Circular Glow */}
          <Circle cx="80" cy="80" r="75" fill="url(#ambientGlow)" />

          {/* Main 4-pointed Sparkle Star */}
          <Path
            d="M80 20 C80 50 92 68 122 80 C92 92 80 110 80 140 C80 110 68 92 38 80 C68 68 80 50 80 20 Z"
            fill="url(#mainStarGrad)"
          />

          {/* Top-Right Secondary Star */}
          <Path
            d="M125 35 C125 43 129 48 137 51 C129 54 125 59 125 67 C125 59 121 54 113 51 C121 48 125 43 125 35 Z"
            fill="url(#accentStarGrad)"
          />

          {/* Bottom-Left Mini Star */}
          <Path
            d="M38 108 C38 113 40 116 45 118 C40 120 38 123 38 128 C38 123 36 120 31 118 C36 116 38 113 38 108 Z"
            fill="#C7D2FE"
          />

          {/* Ambient Tiny Particle Dots */}
          <Circle cx="45" cy="50" r="1.5" fill="#818CF8" opacity={0.6} />
          <Circle cx="120" cy="115" r="1.8" fill="#38BDF8" opacity={0.7} />
          <Circle cx="100" cy="30" r="1.2" fill="#E0E7FF" opacity={0.8} />
          <Circle cx="60" cy="130" r="1.5" fill="#A855F7" opacity={0.5} />
        </Svg>
      </View>

      {/* Main Empty State Text */}
      <Text style={styles.title}>Ask LifeOS anything</Text>
      <Text style={styles.subtitle}>Your personal context is ready.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 40,
  },
  graphicContainer: {
    width: 160,
    height: 160,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
    textAlign: 'center',
    marginTop: 12,
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.55)',
    textAlign: 'center',
    marginTop: 6,
  },
});
