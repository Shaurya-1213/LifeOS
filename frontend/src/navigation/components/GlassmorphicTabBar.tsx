import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
  LayoutChangeEvent,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg, {
  Path,
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Circle,
} from 'react-native-svg';

interface GlassmorphicTabBarProps extends BottomTabBarProps {
  onOpenQuickAdd: () => void;
}

export function GlassmorphicTabBar({
  state,
  navigation,
  onOpenQuickAdd,
}: GlassmorphicTabBarProps) {
  const insets = useSafeAreaInsets();
  const [windowWidth, setWindowWidth] = useState(Dimensions.get('window').width);

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0 && Math.abs(w - windowWidth) > 1) {
      setWindowWidth(w);
    }
  };

  const W = windowWidth;
  const safeBottom = Math.max(insets.bottom, Platform.OS === 'ios' ? 18 : 10) + 20;
  const barHeight = 60;
  const totalHeight = barHeight + safeBottom;
  const cx = W / 2;
  const baseY = 16;
  const R = 22;

  // Full-width SVG path with smooth top shoulders, center notch, and flat bottom edge
  const dockPath = [
    `M 0 ${baseY + R}`,
    `A ${R} ${R} 0 0 1 ${R} ${baseY}`,
    `L ${cx - 54} ${baseY}`,
    `C ${cx - 44} ${baseY}, ${cx - 38} 2, ${cx - 32} 2`,
    `C ${cx - 24} 2, ${cx - 20} 34, ${cx} 34`,
    `C ${cx + 20} 34, ${cx + 22} 2, ${cx + 32} 2`,
    `C ${cx + 38} 2, ${cx + 44} ${baseY}, ${cx + 54} ${baseY}`,
    `L ${W - R} ${baseY}`,
    `A ${R} ${R} 0 0 1 ${W} ${baseY + R}`,
    `L ${W} ${totalHeight}`,
    `L 0 ${totalHeight}`,
    `Z`,
  ].join(' ');

  const getTabConfig = (routeName: string, isFocused: boolean) => {
    switch (routeName) {
      case 'HomeTab':
        return {
          accessibilityLabel: 'Home',
          icon: isFocused ? 'home' : 'home-outline',
          activeColor: '#3B82F6',
          inactiveColor: 'rgba(255, 255, 255, 0.72)',
        };
      case 'AITab':
        return {
          accessibilityLabel: 'LifeOS AI',
          icon: isFocused ? 'sparkles' : 'sparkles-outline',
          activeColor: '#818CF8',
          inactiveColor: 'rgba(255, 255, 255, 0.72)',
        };
      case 'SearchTab':
        return {
          accessibilityLabel: 'Search',
          icon: isFocused ? 'search' : 'search-outline',
          activeColor: '#3B82F6',
          inactiveColor: 'rgba(255, 255, 255, 0.72)',
        };
      case 'ProfileTab':
        return {
          accessibilityLabel: 'Profile',
          icon: isFocused ? 'person' : 'person-outline',
          activeColor: '#3B82F6',
          inactiveColor: 'rgba(255, 255, 255, 0.72)',
        };
      default:
        return {
          accessibilityLabel: routeName,
          icon: 'radio-button-off',
          activeColor: '#3B82F6',
          inactiveColor: 'rgba(255, 255, 255, 0.72)',
        };
    }
  };

  return (
    <View
      style={[styles.outerWrapper, { height: totalHeight }]}
      onLayout={onLayout}
      pointerEvents="box-none"
    >
      {/* Full-width opaque background container stretching flush to screen edges */}
      <View style={[styles.svgContainer, { width: W, height: totalHeight }]}>
        <Svg width={W} height={totalHeight} viewBox={`0 0 ${W} ${totalHeight}`}>
          <Defs>
            <SvgLinearGradient id="dockGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#111726" stopOpacity="0.98" />
              <Stop offset="100%" stopColor="#080C14" stopOpacity="1" />
            </SvgLinearGradient>
          </Defs>
          <Path
            d={dockPath}
            fill="url(#dockGrad)"
            stroke="rgba(255, 255, 255, 0.10)"
            strokeWidth={1}
          />
        </Svg>
      </View>

      {/* Floating Center More Button */}
      <View style={[styles.centerButtonWrapper, { left: cx - 29, top: -12 }]}>
        <TouchableOpacity
          activeOpacity={0.82}
          onPress={onOpenQuickAdd}
          style={styles.centerButton}
          accessibilityRole="button"
          accessibilityLabel="More options and creation"
        >
          {/* SVG Geometric More Mark (4-dot square grid) */}
          <Svg width={26} height={26} viewBox="0 0 24 24">
            <Circle cx="7" cy="7" r="2.6" fill="#FFFFFF" />
            <Circle cx="17" cy="7" r="2.6" fill="#FFFFFF" />
            <Circle cx="7" cy="17" r="2.6" fill="#FFFFFF" />
            <Circle cx="17" cy="17" r="2.6" fill="#FFFFFF" />
          </Svg>
        </TouchableOpacity>
      </View>

      {/* Tab Items Row (Vertically Centered with generous touch area) */}
      <View style={[styles.tabRow, { top: baseY + 8, height: 50 }]}>
        {state.routes.map((route, index) => {
          if (route.name === 'AddTab') {
            return <View key={route.key} style={styles.centerSpacer} />;
          }

          const isFocused = state.index === index;
          const { accessibilityLabel, icon, activeColor, inactiveColor } = getTabConfig(
            route.name,
            isFocused
          );
          const itemColor = isFocused ? activeColor : inactiveColor;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={accessibilityLabel}
              onPress={onPress}
              style={styles.tabButton}
              activeOpacity={0.7}
            >
              <Ionicons
                name={icon as any}
                size={29}
                color={itemColor}
                style={isFocused ? styles.activeGlow : undefined}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    zIndex: 999,
  },
  svgContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  centerButtonWrapper: {
    position: 'absolute',
    width: 58,
    height: 58,
    zIndex: 1000,
  },
  centerButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    ...Platform.select({
      ios: {
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.6,
        shadowRadius: 12,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  tabRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  tabButton: {
    flex: 1,
    height: '100%',
    minWidth: 48,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeGlow: {
    ...Platform.select({
      ios: {
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 6,
      },
    }),
  },
  centerSpacer: {
    width: 60,
    height: '100%',
  },
});
