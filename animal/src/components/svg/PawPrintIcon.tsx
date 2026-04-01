import React from 'react';
import Svg, {Path, Ellipse} from 'react-native-svg';

interface PawPrintIconProps {
  size?: number;
  color?: string;
}

export function PawPrintIcon({size = 24, color = '#fff'}: PawPrintIconProps) {
  const scale = size / 24;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Ellipse cx={7.5} cy={5} rx={2} ry={2.5} fill={color} />
      <Ellipse cx={16.5} cy={5} rx={2} ry={2.5} fill={color} />
      <Ellipse cx={4.5} cy={10} rx={2} ry={2.5} fill={color} />
      <Ellipse cx={19.5} cy={10} rx={2} ry={2.5} fill={color} />
      <Path
        d="M12 22C12 22 6 17 6 14C6 11.5 8.68629 10 12 10C15.3137 10 18 11.5 18 14C18 17 12 22 12 22Z"
        fill={color}
      />
    </Svg>
  );
}
