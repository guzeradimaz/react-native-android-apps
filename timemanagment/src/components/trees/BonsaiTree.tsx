import React from 'react';
import Svg, { Rect, Circle, Ellipse, Path, G } from 'react-native-svg';

interface TreeProps { progress: number; size?: number; }

export default function BonsaiTree({ progress, size = 200 }: TreeProps) {
  const p = Math.max(0, Math.min(1, progress));
  const trunkH = 12 + p * 28;

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      {/* Pot */}
      <Rect x="82" y="175" width="36" height="14" rx="3" fill="#8B4513" />
      <Rect x="78" y="172" width="44" height="6" rx="2" fill="#A0522D" />

      {p < 0.1 && <Ellipse cx="100" cy="168" rx="5" ry="3" fill="#8B6914" />}

      {p > 0.1 && (
        <G opacity={Math.min(1, p * 2)}>
          {/* Curved trunk */}
          <Path
            d={`M100 172 Q${92 - p * 5} ${172 - trunkH * 0.5} ${95 - p * 3} ${172 - trunkH}`}
            stroke="#6B4226"
            strokeWidth={3 + p * 3}
            fill="none"
            strokeLinecap="round"
          />

          {/* Branches */}
          {p > 0.35 && (
            <G opacity={Math.min(1, (p - 0.35) * 3)}>
              <Path
                d={`M${96 - p * 2} ${172 - trunkH * 0.6} Q${80 - p * 8} ${165 - trunkH * 0.65} ${75 - p * 5} ${168 - trunkH * 0.5}`}
                stroke="#6B4226" strokeWidth="2" fill="none" strokeLinecap="round"
              />
              <Path
                d={`M${97 - p * 2} ${172 - trunkH * 0.8} Q${110 + p * 5} ${165 - trunkH * 0.85} ${115 + p * 3} ${168 - trunkH * 0.75}`}
                stroke="#6B4226" strokeWidth="2" fill="none" strokeLinecap="round"
              />
            </G>
          )}

          {/* Canopy puffs */}
          {p > 0.25 && (
            <G>
              <Circle cx={95 - p * 3} cy={170 - trunkH} r={p * 18} fill="#2D6A4F" />
              {p > 0.5 && (
                <>
                  <Circle cx={75 - p * 5} cy={168 - trunkH * 0.5} r={p * 12} fill="#3A7D5C" />
                  <Circle cx={115 + p * 3} cy={168 - trunkH * 0.75} r={p * 14} fill="#2D7A4F" />
                </>
              )}
              {p > 0.8 && (
                <Circle cx={88} cy={165 - trunkH * 0.9} r={p * 10} fill="#247A48" />
              )}
            </G>
          )}
        </G>
      )}
    </Svg>
  );
}
