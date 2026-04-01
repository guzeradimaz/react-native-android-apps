import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface CrownIconProps {
  size?: number;
  color?: string;
}

export function CrownIcon({size = 24, color = '#E0BA5C'}: CrownIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M2 8L5 20H19L22 8L17 12L12 4L7 12L2 8Z"
        fill={color}
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M5 20H19"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}
