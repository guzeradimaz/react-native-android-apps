import React from 'react';
import Svg, {Path, Circle, G, Line, Rect} from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export const MathIcon: React.FC<IconProps> = ({size = 32, color = '#F43F5E'}) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <Path d="M8 16H24" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <Path d="M16 8V24" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <Path d="M9 9L23 23" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    <Path d="M23 9L9 23" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
  </Svg>
);

export const PhysicsIcon: React.FC<IconProps> = ({size = 32, color = '#8B5CF6'}) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <Circle cx="16" cy="16" r="3" fill={color} />
    <G opacity="0.8">
      <Path
        d="M16 6C20.4 6 24 10.5 24 16C24 21.5 20.4 26 16 26C11.6 26 8 21.5 8 16C8 10.5 11.6 6 16 6Z"
        stroke={color}
        strokeWidth="1.5"
      />
      <Path
        d="M6 12C8.2 16.4 12.5 20 16 20C19.5 20 23.8 16.4 26 12"
        stroke={color}
        strokeWidth="1.5"
      />
    </G>
  </Svg>
);

export const ChemistryIcon: React.FC<IconProps> = ({size = 32, color = '#14B8A6'}) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <Path
      d="M12 4V12L6 26H26L20 12V4"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <Line x1="12" y1="4" x2="20" y2="4" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path
      d="M10 20H22"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.5"
    />
    <Circle cx="14" cy="23" r="1.5" fill={color} opacity="0.6" />
    <Circle cx="19" cy="22" r="1" fill={color} opacity="0.6" />
  </Svg>
);

export const AtomIcon: React.FC<IconProps> = ({size = 32, color = '#F43F5E'}) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <Circle cx="16" cy="16" r="2.5" fill={color} />
    <Path
      d="M16 8C21 8 25 11.6 25 16C25 20.4 21 24 16 24C11 24 7 20.4 7 16C7 11.6 11 8 16 8Z"
      stroke={color}
      strokeWidth="1.5"
      opacity="0.7"
    />
    <Path
      d="M11 9C13 14 13 18 11 23"
      stroke={color}
      strokeWidth="1.5"
      opacity="0.5"
    />
    <Path
      d="M21 9C19 14 19 18 21 23"
      stroke={color}
      strokeWidth="1.5"
      opacity="0.5"
    />
  </Svg>
);
