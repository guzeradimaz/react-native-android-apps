import React from 'react';
import Svg, { Rect, Ellipse, Path, G } from 'react-native-svg';
import { Colors } from '../../app/theme';

interface TreeProps { progress: number; size?: number; }

export default function WillowTree({ progress, size = 200 }: TreeProps) {
  const p = Math.max(0, Math.min(1, progress));
  const trunkH = 20 + p * 42;

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Ellipse cx="100" cy="185" rx={40 + p * 20} ry="8" fill="#2D4A2E" opacity={0.3} />
      <Rect x={96 - p * 2} y={185 - trunkH} width={8 + p * 4} height={trunkH} rx="3" fill="#5C4033" />

      {p < 0.1 && <Ellipse cx="100" cy="180" rx="5" ry="3" fill="#8B6914" />}

      {p > 0.25 && (
        <G opacity={Math.min(1, (p - 0.2) * 2)}>
          {/* Drooping branches */}
          <Path d={`M95 ${165 - trunkH} Q60 ${140 - trunkH * 0.5} ${55 - p * 5} ${180}`}
            stroke="#4A8C5C" strokeWidth={2 + p * 2} fill="none" strokeLinecap="round" />
          <Path d={`M105 ${165 - trunkH} Q140 ${140 - trunkH * 0.5} ${145 + p * 5} ${180}`}
            stroke="#4A8C5C" strokeWidth={2 + p * 2} fill="none" strokeLinecap="round" />
          {p > 0.5 && (
            <>
              <Path d={`M92 ${168 - trunkH} Q50 ${145 - trunkH * 0.4} ${48 - p * 3} ${175}`}
                stroke="#52B788" strokeWidth={1.5 + p} fill="none" strokeLinecap="round" />
              <Path d={`M108 ${168 - trunkH} Q150 ${145 - trunkH * 0.4} ${152 + p * 3} ${175}`}
                stroke="#52B788" strokeWidth={1.5 + p} fill="none" strokeLinecap="round" />
            </>
          )}
          {p > 0.7 && (
            <>
              <Path d={`M98 ${163 - trunkH} Q70 ${150 - trunkH * 0.3} ${65} ${183}`}
                stroke="#3A7D5C" strokeWidth={1 + p} fill="none" strokeLinecap="round" />
              <Path d={`M102 ${163 - trunkH} Q130 ${150 - trunkH * 0.3} ${135} ${183}`}
                stroke="#3A7D5C" strokeWidth={1 + p} fill="none" strokeLinecap="round" />
            </>
          )}

          {/* Small canopy top */}
          <Ellipse cx="100" cy={160 - trunkH} rx={p * 20} ry={p * 15} fill="#3A7D5C" opacity={0.8} />
        </G>
      )}
    </Svg>
  );
}
