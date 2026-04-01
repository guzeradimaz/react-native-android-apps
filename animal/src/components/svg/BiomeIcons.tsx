import React from 'react';
import Svg, {Path, Circle} from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export function SavannaIcon({size = 24, color = '#C89A4A'}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={6} r={4} fill={color} opacity={0.8} />
      <Path d="M12 10V20" stroke={color} strokeWidth={2} />
      <Path d="M8 14L12 10L16 14" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Path d="M2 20H22" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function OceanIcon({size = 24, color = '#3A8CB0'}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M2 12C4 10 6 14 8 12C10 10 12 14 14 12C16 10 18 14 20 12C22 10 22 10 22 10"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M2 17C4 15 6 19 8 17C10 15 12 19 14 17C16 15 18 19 20 17C22 15 22 15 22 15"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.6}
      />
      <Path
        d="M2 7C4 5 6 9 8 7C10 5 12 9 14 7C16 5 18 9 20 7C22 5 22 5 22 5"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.3}
      />
    </Svg>
  );
}

export function ForestIcon({size = 24, color = '#4A9A6C'}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2L6 10H18L12 2Z" fill={color} />
      <Path d="M12 7L5 17H19L12 7Z" fill={color} opacity={0.7} />
      <Path d="M10 17H14V22H10V17Z" fill={color} opacity={0.5} />
    </Svg>
  );
}

export function ArcticIcon({size = 24, color = '#8AC4D4'}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2V22" stroke={color} strokeWidth={2} />
      <Path d="M2 12H22" stroke={color} strokeWidth={2} />
      <Path d="M4.93 4.93L19.07 19.07" stroke={color} strokeWidth={2} />
      <Path d="M19.07 4.93L4.93 19.07" stroke={color} strokeWidth={2} />
      <Circle cx={12} cy={12} r={3} fill={color} opacity={0.3} />
    </Svg>
  );
}

export function DesertIcon({size = 24, color = '#C87A3A'}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={18} cy={5} r={3} fill={color} opacity={0.8} />
      <Path
        d="M2 20C4 14 7 10 9 10C11 10 11 16 13 16C15 16 16 12 18 12C20 12 22 20 22 20H2Z"
        fill={color}
        opacity={0.4}
      />
      <Path d="M2 20H22" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function MountainsIcon({size = 24, color = '#7A5CB0'}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 4L2 20H22L12 4Z" fill={color} opacity={0.3} />
      <Path d="M12 4L2 20H22L12 4Z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M9 12L12 8L15 12" stroke={color} strokeWidth={1.5} opacity={0.6} />
    </Svg>
  );
}

export const biomeIconMap: Record<string, React.FC<IconProps>> = {
  savanna: SavannaIcon,
  ocean: OceanIcon,
  forest: ForestIcon,
  arctic: ArcticIcon,
  desert: DesertIcon,
  mountains: MountainsIcon,
};
