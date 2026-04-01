import React from 'react';
import Svg, { Rect, Circle, Ellipse, G } from 'react-native-svg';
import { Colors } from '../../app/theme';

interface TreeProps { progress: number; size?: number; }

export default function RedwoodTree({ progress, size = 200 }: TreeProps) {
  const p = Math.max(0, Math.min(1, progress));
  const trunkH = 20 + p * 90;
  const trunkW = 10 + p * 10;

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Ellipse cx="100" cy="185" rx={30 + p * 20} ry="7" fill="#2D4A2E" opacity={0.4} />

      {p < 0.1 && <Ellipse cx="100" cy="180" rx="5" ry="3" fill="#8B6914" />}

      {p > 0.1 && (
        <G opacity={Math.min(1, p * 2)}>
          {/* Massive trunk */}
          <Rect
            x={100 - trunkW / 2}
            y={185 - trunkH}
            width={trunkW}
            height={trunkH}
            rx="3"
            fill="#654321"
          />
          {/* Trunk texture */}
          <Rect
            x={100 - trunkW / 2 + 2}
            y={185 - trunkH + 5}
            width={3}
            height={trunkH - 10}
            rx="1"
            fill="#7B5B3A"
            opacity={0.4}
          />

          {/* Canopy layers - wider at bottom, narrow at top */}
          {p > 0.2 && (
            <G>
              {/* Bottom canopy */}
              <Ellipse
                cx="100"
                cy={185 - trunkH * 0.35}
                rx={p * 35}
                ry={p * 12}
                fill="#1B5E3B"
                opacity={Math.min(1, p * 2)}
              />
              {p > 0.4 && (
                <Ellipse
                  cx="100"
                  cy={185 - trunkH * 0.5}
                  rx={p * 30}
                  ry={p * 10}
                  fill="#2D6A4F"
                />
              )}
              {p > 0.55 && (
                <Ellipse
                  cx="100"
                  cy={185 - trunkH * 0.65}
                  rx={p * 25}
                  ry={p * 9}
                  fill="#2D7A4F"
                />
              )}
              {p > 0.7 && (
                <Ellipse
                  cx="100"
                  cy={185 - trunkH * 0.78}
                  rx={p * 20}
                  ry={p * 8}
                  fill="#3A8D5C"
                />
              )}
              {p > 0.85 && (
                <Ellipse
                  cx="100"
                  cy={185 - trunkH * 0.9}
                  rx={p * 14}
                  ry={p * 6}
                  fill="#4A9C5C"
                />
              )}
            </G>
          )}

          {/* Crown sparkle */}
          {p >= 1 && (
            <G opacity={0.7}>
              <Circle cx="100" cy={80} r="2.5" fill="#FFD700" />
              <Circle cx="85" cy={95} r="1.5" fill="#FFD700" />
              <Circle cx="115" cy={90} r="2" fill="#FFD700" />
            </G>
          )}
        </G>
      )}
    </Svg>
  );
}
