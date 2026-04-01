import React from 'react';
import Svg, { Rect, Ellipse, Line, Path, G } from 'react-native-svg';

interface TreeProps { progress: number; size?: number; }

export default function BambooTree({ progress, size = 200 }: TreeProps) {
  const p = Math.max(0, Math.min(1, progress));
  const height = p * 110;

  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Ellipse cx="100" cy="185" rx={20 + p * 10} ry="5" fill="#2D4A2E" opacity={0.3} />

      {p < 0.1 && <Ellipse cx="100" cy="180" rx="5" ry="3" fill="#8B6914" />}

      {p > 0.1 && (
        <G opacity={Math.min(1, p * 2)}>
          {/* Main stalk */}
          <Rect x="97" y={185 - height} width="6" height={height} rx="3" fill="#4A8C5C" />
          {/* Segment lines */}
          {p > 0.3 && Array.from({ length: Math.floor(p * 5) }).map((_, i) => (
            <Line
              key={`seg${i}`}
              x1="96" y1={185 - (height / (Math.floor(p * 5) + 1)) * (i + 1)}
              x2="104" y2={185 - (height / (Math.floor(p * 5) + 1)) * (i + 1)}
              stroke="#3A7040" strokeWidth="1.5"
            />
          ))}

          {/* Second stalk */}
          {p > 0.4 && (
            <Rect x="108" y={185 - height * 0.75} width="5" height={height * 0.75} rx="2.5" fill="#52B788" />
          )}

          {/* Third stalk */}
          {p > 0.6 && (
            <Rect x="87" y={185 - height * 0.6} width="5" height={height * 0.6} rx="2.5" fill="#3A8C5C" />
          )}

          {/* Leaves */}
          {p > 0.35 && (
            <G>
              <Path d={`M103 ${185 - height * 0.6} Q115 ${180 - height * 0.65} 120 ${182 - height * 0.55}`}
                stroke="#3A8C5C" strokeWidth="2" fill="none" />
              {p > 0.55 && (
                <Path d={`M97 ${185 - height * 0.75} Q82 ${180 - height * 0.8} 78 ${182 - height * 0.7}`}
                  stroke="#52B788" strokeWidth="2" fill="none" />
              )}
              {p > 0.8 && (
                <>
                  <Path d={`M103 ${185 - height * 0.9} Q118 ${178 - height * 0.92} 125 ${182 - height * 0.85}`}
                    stroke="#4A8C5C" strokeWidth="1.5" fill="none" />
                  <Path d={`M97 ${185 - height * 0.4} Q85 ${183 - height * 0.45} 80 ${185 - height * 0.35}`}
                    stroke="#52B788" strokeWidth="1.5" fill="none" />
                </>
              )}
            </G>
          )}
        </G>
      )}
    </Svg>
  );
}
