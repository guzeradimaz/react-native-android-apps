import React from 'react';
import Svg, { Rect, Circle, Ellipse, Path, G } from 'react-native-svg';
import { Colors } from '../../app/theme';

interface TreeProps { progress: number; size?: number; }

export default function MapleTree({ progress, size = 200 }: TreeProps) {
  const p = Math.max(0, Math.min(1, progress));
  const trunkH = 18 + p * 38;

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Ellipse cx="100" cy="185" rx={35 + p * 18} ry="7" fill="#4A2E1A" opacity={0.3} />
      <Rect x={96 - p * 2} y={185 - trunkH} width={8 + p * 4} height={trunkH} rx="3" fill={Colors.treeTrunk} />

      {p > 0.25 && (
        <G opacity={Math.min(1, (p - 0.25) * 3)}>
          <Path d={`M100 ${162 - p * 28} L${82 - p * 8} ${150 - p * 22}`} stroke={Colors.treeTrunk} strokeWidth="3" strokeLinecap="round" />
          <Path d={`M100 ${158 - p * 22} L${118 + p * 8} ${146 - p * 18}`} stroke={Colors.treeTrunk} strokeWidth="3" strokeLinecap="round" />
        </G>
      )}

      {p < 0.1 && <Ellipse cx="100" cy="180" rx="5" ry="3" fill="#8B6914" />}

      {p > 0.2 && (
        <G opacity={Math.min(1, p * 1.5)}>
          <Circle cx="100" cy={155 - trunkH + 10} r={p * 42} fill={Colors.treeLeafOrange} />
          {p > 0.45 && <Circle cx={82} cy={150 - trunkH + 5} r={p * 30} fill="#D35400" />}
          {p > 0.45 && <Circle cx={118} cy={150 - trunkH + 5} r={p * 30} fill="#E67E22" />}
          {p > 0.7 && <Circle cx="100" cy={140 - trunkH} r={p * 32} fill="#C0392B" opacity={0.7} />}
        </G>
      )}

      {p >= 0.95 && (
        <G opacity={0.5}>
          <Circle cx="75" cy="165" r="2.5" fill={Colors.treeLeafOrange} />
          <Circle cx="125" cy="160" r="2" fill="#D35400" />
          <Circle cx="90" cy="172" r="3" fill={Colors.treeLeafYellow} />
        </G>
      )}
    </Svg>
  );
}
