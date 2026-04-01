import React from 'react';
import Svg, { Rect, Polygon, Ellipse, Circle, G } from 'react-native-svg';
import { Colors } from '../../app/theme';

interface TreeProps { progress: number; size?: number; }

export default function PineTree({ progress, size = 200 }: TreeProps) {
  const p = Math.max(0, Math.min(1, progress));
  const trunkH = 15 + p * 25;

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Ellipse cx="100" cy="185" rx={30 + p * 15} ry="6" fill="#2D4A2E" opacity={0.4} />
      <Rect x="96" y={185 - trunkH} width="8" height={trunkH} rx="2" fill={Colors.treeTrunk} />

      {p < 0.1 && <Ellipse cx="100" cy="180" rx="5" ry="3" fill="#8B6914" />}

      {p > 0.15 && (
        <G opacity={Math.min(1, p * 2)}>
          <Polygon
            points={`100,${185 - trunkH - p * 60} ${70 - p * 15},${185 - trunkH + 5} ${130 + p * 15},${185 - trunkH + 5}`}
            fill="#1B5E3B"
          />
          {p > 0.4 && (
            <Polygon
              points={`100,${175 - trunkH - p * 55} ${75 - p * 10},${185 - trunkH - 10} ${125 + p * 10},${185 - trunkH - 10}`}
              fill="#2D7A4F"
            />
          )}
          {p > 0.65 && (
            <Polygon
              points={`100,${165 - trunkH - p * 45} ${82 - p * 5},${185 - trunkH - 25} ${118 + p * 5},${185 - trunkH - 25}`}
              fill="#3A8D5C"
            />
          )}
        </G>
      )}

      {p >= 1 && (
        <G opacity={0.7}>
          <Circle cx="100" cy={80} r="3" fill="#FFD700" />
          <Circle cx="88" cy={110} r="2" fill="#FFD700" />
          <Circle cx="112" cy={105} r="2" fill="#FFD700" />
        </G>
      )}
    </Svg>
  );
}
