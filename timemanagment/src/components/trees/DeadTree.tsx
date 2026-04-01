import React from 'react';
import Svg, { Rect, Path, Circle, Ellipse, G } from 'react-native-svg';

interface DeadTreeProps {
  size?: number;
}

export default function DeadTree({ size = 200 }: DeadTreeProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      {/* Ground */}
      <Ellipse cx="100" cy="185" rx="25" ry="6" fill="#4A3A2A" opacity={0.4} />

      {/* Dead stump */}
      <Rect x="93" y="160" width="14" height="25" rx="3" fill="#6C6C6C" />

      {/* Broken branches */}
      <Path d="M100 165 L85 155" stroke="#6C6C6C" strokeWidth="3" strokeLinecap="round" />
      <Path d="M100 168 L115 158" stroke="#6C6C6C" strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M85 155 L82 148" stroke="#7A7A7A" strokeWidth="2" strokeLinecap="round" />

      {/* Crack detail */}
      <Path d="M98 162 L100 172 L102 165" stroke="#4A4A4A" strokeWidth="1" fill="none" />

      {/* Sad face */}
      <G opacity={0.3}>
        <Circle cx="95" cy="167" r="1" fill="#4A4A4A" />
        <Circle cx="105" cy="167" r="1" fill="#4A4A4A" />
        <Path d="M95 172 Q100 170 105 172" stroke="#4A4A4A" strokeWidth="1" fill="none" />
      </G>
    </Svg>
  );
}
