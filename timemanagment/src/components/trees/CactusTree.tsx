import React from 'react';
import Svg, { Rect, Ellipse, Circle, Path, G } from 'react-native-svg';

interface TreeProps { progress: number; size?: number; }

export default function CactusTree({ progress, size = 200 }: TreeProps) {
  const p = Math.max(0, Math.min(1, progress));
  const height = 15 + p * 70;

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      {/* Sandy ground */}
      <Ellipse cx="100" cy="185" rx={30 + p * 12} ry="6" fill="#C2A868" opacity={0.3} />

      {p < 0.1 && <Ellipse cx="100" cy="180" rx="5" ry="3" fill="#8B6914" />}

      {p > 0.1 && (
        <G opacity={Math.min(1, p * 2)}>
          {/* Main body */}
          <Rect x="92" y={185 - height} width="16" height={height} rx="8" fill="#2D8B46" />
          <Rect x="94" y={185 - height + 2} width="3" height={height - 4} rx="1.5" fill="#3AA05C" opacity={0.4} />

          {/* Left arm */}
          {p > 0.45 && (
            <G opacity={Math.min(1, (p - 0.45) * 4)}>
              <Rect x={78} y={185 - height * 0.55} width="14" height="12" rx="6" fill="#2D8B46"
                rotation={0} />
              <Rect x={78} y={185 - height * 0.55 - p * 20} width="12" height={12 + p * 20} rx="6" fill="#2D8B46" />
            </G>
          )}

          {/* Right arm */}
          {p > 0.6 && (
            <G opacity={Math.min(1, (p - 0.6) * 4)}>
              <Rect x={108} y={185 - height * 0.4} width="14" height="12" rx="6" fill="#2D8B46" />
              <Rect x={110} y={185 - height * 0.4 - p * 15} width="12" height={12 + p * 15} rx="6" fill="#2D8B46" />
            </G>
          )}

          {/* Flower on top at maturity */}
          {p >= 0.9 && (
            <G>
              <Circle cx="100" cy={183 - height} r="5" fill="#FF6B8A" />
              <Circle cx="100" cy={183 - height} r="2.5" fill="#FFD700" />
            </G>
          )}
        </G>
      )}
    </Svg>
  );
}
