import React from 'react';
import Svg, { Rect, Circle, Ellipse, Path, G } from 'react-native-svg';
import { Colors } from '../../app/theme';

interface TreeProps {
  progress: number;
  size?: number;
}

export default function OakTree({ progress, size = 200 }: TreeProps) {
  const p = Math.max(0, Math.min(1, progress));
  const trunkHeight = 20 + p * 40;
  const canopySize = p * 50;
  const leafOpacity = Math.min(1, p * 1.5);

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      {/* Ground */}
      <Ellipse cx="100" cy="185" rx={40 + p * 20} ry="8" fill="#2D4A2E" opacity={0.5} />

      {/* Trunk */}
      <Rect
        x={95 - p * 3}
        y={185 - trunkHeight}
        width={10 + p * 6}
        height={trunkHeight}
        rx="3"
        fill={Colors.treeTrunk}
      />

      {/* Branches - appear at 30%+ */}
      {p > 0.3 && (
        <G opacity={Math.min(1, (p - 0.3) * 3)}>
          <Path
            d={`M100 ${160 - p * 30} L${80 - p * 10} ${145 - p * 25}`}
            stroke={Colors.treeTrunk}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <Path
            d={`M100 ${155 - p * 25} L${120 + p * 10} ${140 - p * 20}`}
            stroke={Colors.treeTrunk}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </G>
      )}

      {/* Canopy layers */}
      {p > 0.15 && (
        <G opacity={leafOpacity}>
          <Circle
            cx="100"
            cy={155 - trunkHeight + 10}
            r={canopySize * 0.8}
            fill={Colors.treeLeafGreen}
          />
          {p > 0.4 && (
            <Circle
              cx={85}
              cy={150 - trunkHeight + 5}
              r={canopySize * 0.65}
              fill="#3A7D5C"
            />
          )}
          {p > 0.4 && (
            <Circle
              cx={115}
              cy={150 - trunkHeight + 5}
              r={canopySize * 0.65}
              fill="#3A7D5C"
            />
          )}
          {p > 0.6 && (
            <Circle
              cx={100}
              cy={140 - trunkHeight}
              r={canopySize * 0.7}
              fill="#247A48"
            />
          )}
          {p > 0.8 && (
            <>
              <Circle cx={80} cy={145 - trunkHeight} r={canopySize * 0.5} fill="#1E6B3C" />
              <Circle cx={120} cy={145 - trunkHeight} r={canopySize * 0.5} fill="#1E6B3C" />
            </>
          )}
        </G>
      )}

      {/* Seed at start */}
      {p < 0.1 && (
        <G>
          <Ellipse cx="100" cy="180" rx="6" ry="4" fill="#8B6914" />
          <Circle cx="100" cy="177" r="3" fill="#A07D1A" />
        </G>
      )}

      {/* Sparkle for mature tree */}
      {p >= 1 && (
        <G opacity={0.8}>
          <Circle cx="80" cy={100} r="2" fill="#FFD700" />
          <Circle cx="120" cy={90} r="1.5" fill="#FFD700" />
          <Circle cx="95" cy={80} r="1.8" fill="#FFD700" />
          <Circle cx="110" cy={105} r="1.5" fill="#FFD700" />
        </G>
      )}
    </Svg>
  );
}
