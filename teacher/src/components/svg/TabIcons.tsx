import React from 'react';
import Svg, {Path, Circle, G} from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export const ExploreIcon: React.FC<IconProps> = ({size = 24, color = '#000'}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.8" />
    <Path
      d="M14.5 9.5L10.5 10.5L9.5 14.5L13.5 13.5L14.5 9.5Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </Svg>
);

export const LessonsIcon: React.FC<IconProps> = ({size = 24, color = '#000'}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M4 19.5V4.5C4 3.67 4.67 3 5.5 3H18.5C19.33 3 20 3.67 20 4.5V19.5C20 20.33 19.33 21 18.5 21H5.5C4.67 21 4 20.33 4 19.5Z"
      stroke={color}
      strokeWidth="1.8"
    />
    <Path d="M8 7H16" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M8 11H16" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <Path d="M8 15H12" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);

export const FormulasIcon: React.FC<IconProps> = ({size = 24, color = '#000'}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M7 4V10L12 20H17"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M5 8H10"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <Circle cx="17" cy="7" r="3" stroke={color} strokeWidth="1.8" />
  </Svg>
);

export const QuizIcon: React.FC<IconProps> = ({size = 24, color = '#000'}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </Svg>
);

export const ProfileIcon: React.FC<IconProps> = ({size = 24, color = '#000'}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.8" />
    <Path
      d="M5 20C5 17.24 8.13 15 12 15C15.87 15 19 17.24 19 20"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </Svg>
);
