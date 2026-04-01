import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Colors } from '../../app/theme';

interface TimerRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  children?: React.ReactNode;
}

export default function TimerRing({
  progress,
  size = 280,
  strokeWidth = 6,
  children,
}: TimerRingProps) {
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - Math.min(1, progress));

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Glow behind ring */}
      <View style={[styles.glow, { width: size + 20, height: size + 20, borderRadius: (size + 20) / 2 }]} />

      <Svg width={size} height={size} style={styles.svg}>
        <Defs>
          <LinearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={Colors.primaryLight} />
            <Stop offset="1" stopColor={Colors.primary} />
          </LinearGradient>
        </Defs>

        {/* Background track */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={Colors.border}
          strokeWidth={strokeWidth}
          fill="transparent"
          opacity={0.5}
        />

        {/* Outer subtle ring */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius + strokeWidth}
          stroke={Colors.border}
          strokeWidth={1}
          fill="transparent"
          opacity={0.2}
        />

        {/* Progress ring */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#ringGrad)"
          strokeWidth={strokeWidth + 1}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />

        {/* Dot at progress end */}
        {progress > 0.02 && (
          <Circle
            cx={size / 2 + radius * Math.cos((progress * 360 - 90) * Math.PI / 180)}
            cy={size / 2 + radius * Math.sin((progress * 360 - 90) * Math.PI / 180)}
            r={strokeWidth / 2 + 2}
            fill={Colors.primaryLight}
            opacity={0.9}
          />
        )}
      </Svg>
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    backgroundColor: Colors.primary,
    opacity: 0.04,
  },
  svg: {
    position: 'absolute',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
