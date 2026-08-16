import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { useAppTheme } from '../../../theme/ThemeProvider';

const { width } = Dimensions.get('window');
const CHART_HEIGHT = 150;

interface BarChartProps {
  data: { label: string; value: number }[];
  color?: string;
}

export const BarChart: React.FC<BarChartProps> = ({ data, color }) => {
  const { theme } = useAppTheme(); const colors = theme.colors;
  const maxVal = Math.max(...data.map(d => d.value), 1);
  const barColor = color || colors.primary;

  return (
    <View style={styles.chartContainer}>
      {data.map((item, index) => {
        const height = (item.value / maxVal) * CHART_HEIGHT;
        return (
          <View key={index} style={styles.barWrapper}>
            <Text style={[styles.barLabelTop, { color: colors.secondary }]}>${item.value}</Text>
            <View style={[styles.barBackground, { height: CHART_HEIGHT, backgroundColor: colors.border }]}>
              <AnimatedBar height={height} color={barColor} />
            </View>
            <Text style={[styles.barLabel, { color: colors.secondary }]} numberOfLines={1}>{item.label}</Text>
          </View>
        );
      })}
    </View>
  );
};

const AnimatedBar = ({ height, color }: { height: number, color: string }) => {
  const animatedHeight = useSharedValue(0);

  useEffect(() => {
    animatedHeight.value = withTiming(height, {
      duration: 800,
      easing: Easing.out(Easing.exp),
    });
  }, [height, animatedHeight]);

  const style = useAnimatedStyle(() => ({
    height: animatedHeight.value,
  }));

  return <Animated.View style={[styles.barFill, { backgroundColor: color }, style]} />;
};

const styles = StyleSheet.create({
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: CHART_HEIGHT + 40,
    marginTop: 16,
  },
  barWrapper: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  barBackground: {
    width: '100%',
    maxWidth: 40,
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  barFill: {
    width: '100%',
    borderRadius: 8,
  },
  barLabel: {
    marginTop: 8,
    fontSize: 10,
    textAlign: 'center',
  },
  barLabelTop: {
    marginBottom: 4,
    fontSize: 8,
    textAlign: 'center',
  }
});
