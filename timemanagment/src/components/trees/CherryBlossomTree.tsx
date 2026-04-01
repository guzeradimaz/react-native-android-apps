import React from 'react';
import Svg, { Rect, Circle, Ellipse, Path, G } from 'react-native-svg';
import { Colors } from '../../app/theme';

interface TreeProps { progress: number; size?: number; }

export default function CherryBlossomTree({ progress, size = 200 }: TreeProps) {
  const p = Math.max(0, Math.min(1, progress));
  const trunkH = 18 + p * 35;

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Ellipse cx="100" cy="185" rx={35 + p * 18} ry="7" fill="#3D2E2E" opacity={0.3} />
      <Rect x={96 - p * 2} y={185 - trunkH} width={8 + p * 4} height={trunkH} rx="3" fill="#6B4226" />

      {p > 0.3 && (
        <G opacity={Math.min(1, (p - 0.3) * 3)}>
          <Path d={`M100 ${160 - p * 25} L${80 - p * 8} ${148 - p * 22}`} stroke="#6B4226" strokeWidth="3" strokeLinecap="round" />
          <Path d={`M100 ${155 - p * 20} L${118 + p * 8} ${143 - p * 18}`} stroke="#6B4226" strokeWidth="3" strokeLinecap="round" />
        </G>
      )}

      {p < 0.1 && <Ellipse cx="100" cy="180" rx="5" ry="3" fill="#8B6914" />}

      {p > 0.2 && (
        <G opacity={Math.min(1, p * 1.5)}>
          <Circle cx="100" cy={155 - trunkH + 10} r={p * 40} fill={Colors.treeLeafPink} opacity={0.8} />
          {p > 0.5 && <Circle cx={83} cy={150 - trunkH + 5} r={p * 28} fill="#FFB0C4" opacity={0.7} />}
          {p > 0.5 && <Circle cx={117} cy={150 - trunkH + 5} r={p * 28} fill="#FFB0C4" opacity={0.7} />}
          {p > 0.75 && <Circle cx={100} cy={140 - trunkH} r={p * 30} fill="#FFC0CB" opacity={0.6} />}
        </G>
      )}

      {p >= 0.9 && (
        <G opacity={0.6}>
          <Circle cx="70" cy="160" r="3" fill={Colors.treeLeafPink} />
          <Circle cx="130" cy="155" r="2.5" fill={Colors.treeLeafPink} />
          <Circle cx="85" cy="170" r="2" fill={Colors.treeLeafPink} />
          <Circle cx="115" cy="168" r="2.5" fill="#FFB0C4" />
        </G>
      )}
    </Svg>
  );
}
