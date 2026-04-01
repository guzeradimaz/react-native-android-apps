import React from 'react';
import Svg, { Rect, Ellipse, Path, Circle, G } from 'react-native-svg';

interface TreeProps { progress: number; size?: number; }

export default function PalmTree({ progress, size = 200 }: TreeProps) {
  const p = Math.max(0, Math.min(1, progress));
  const trunkH = 15 + p * 75;

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Ellipse cx="100" cy="185" rx={25 + p * 10} ry="5" fill="#C2A868" opacity={0.3} />

      {p < 0.1 && <Ellipse cx="100" cy="180" rx="5" ry="3" fill="#8B6914" />}

      {p > 0.1 && (
        <G opacity={Math.min(1, p * 2)}>
          {/* Curved trunk */}
          <Path
            d={`M100 185 Q${105 + p * 3} ${185 - trunkH * 0.5} ${102 + p * 2} ${185 - trunkH}`}
            stroke="#8B7355"
            strokeWidth={5 + p * 3}
            fill="none"
            strokeLinecap="round"
          />

          {/* Fronds */}
          {p > 0.3 && (
            <G opacity={Math.min(1, (p - 0.3) * 2.5)}>
              {/* Right frond */}
              <Path
                d={`M${102 + p * 2} ${185 - trunkH} Q${130 + p * 10} ${175 - trunkH} ${140 + p * 8} ${185 - trunkH + 20}`}
                stroke="#2D8B46" strokeWidth={2 + p} fill="none" strokeLinecap="round"
              />
              {/* Left frond */}
              <Path
                d={`M${102 + p * 2} ${185 - trunkH} Q${70 - p * 10} ${175 - trunkH} ${60 - p * 8} ${185 - trunkH + 20}`}
                stroke="#3AA05C" strokeWidth={2 + p} fill="none" strokeLinecap="round"
              />
              {p > 0.5 && (
                <>
                  {/* Upper fronds */}
                  <Path
                    d={`M${102 + p * 2} ${185 - trunkH} Q${120 + p * 5} ${170 - trunkH} ${125 + p * 5} ${180 - trunkH + 5}`}
                    stroke="#4A9C5C" strokeWidth={1.5 + p * 0.5} fill="none" strokeLinecap="round"
                  />
                  <Path
                    d={`M${102 + p * 2} ${185 - trunkH} Q${80 - p * 5} ${170 - trunkH} ${75 - p * 5} ${180 - trunkH + 5}`}
                    stroke="#4A9C5C" strokeWidth={1.5 + p * 0.5} fill="none" strokeLinecap="round"
                  />
                  {/* Top frond */}
                  <Path
                    d={`M${102 + p * 2} ${185 - trunkH} Q${100} ${165 - trunkH} ${98} ${170 - trunkH - 5}`}
                    stroke="#2D8B46" strokeWidth={2} fill="none" strokeLinecap="round"
                  />
                </>
              )}
            </G>
          )}

          {/* Coconuts */}
          {p >= 0.85 && (
            <G>
              <Circle cx={100} cy={187 - trunkH} r="4" fill="#8B6914" />
              <Circle cx={107} cy={188 - trunkH} r="3.5" fill="#A07D1A" />
            </G>
          )}
        </G>
      )}
    </Svg>
  );
}
