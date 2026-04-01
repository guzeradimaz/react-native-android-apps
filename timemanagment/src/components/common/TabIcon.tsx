import React from 'react';
import Svg, { Path, Circle, Rect, G } from 'react-native-svg';

interface TabIconProps {
  name: 'forest' | 'focus' | 'tasks' | 'stats' | 'shop';
  focused: boolean;
  size?: number;
}

const ACTIVE = '#C87E5A';
const INACTIVE = '#8A8D96';

export default function TabIcon({ name, focused, size = 24 }: TabIconProps) {
  const color = focused ? ACTIVE : INACTIVE;

  switch (name) {
    case 'forest':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path d="M12 2L6 10h3l-3 6h4l-3 6h10l-3-6h4l-3-6h3L12 2z" fill={color} opacity={focused ? 1 : 0.6} />
          <Rect x="11" y="18" width="2" height="4" rx="1" fill={focused ? '#8B6914' : INACTIVE} />
        </Svg>
      );
    case 'focus':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2.5" fill="none" />
          <Path d="M12 6v6l4 2" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {focused && <Circle cx="12" cy="12" r="3" fill={color} opacity={0.3} />}
        </Svg>
      );
    case 'tasks':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x="3" y="3" width="18" height="18" rx="4" stroke={color} strokeWidth="2" fill="none" />
          <Path d="M8 12l2.5 2.5L16 9" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'stats':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x="4" y="13" width="4" height="8" rx="1" fill={color} opacity={focused ? 0.8 : 0.4} />
          <Rect x="10" y="8" width="4" height="13" rx="1" fill={color} opacity={focused ? 0.9 : 0.5} />
          <Rect x="16" y="3" width="4" height="18" rx="1" fill={color} />
        </Svg>
      );
    case 'shop':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" fill="none" />
          <Path d="M12 7v10M7 12h10" stroke={color} strokeWidth="2" strokeLinecap="round" opacity={focused ? 0 : 0.6} />
          {focused && (
            <G>
              <Path d="M9 11l1.5 1.5L15 8" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <Circle cx="12" cy="12" r="5" fill={color} opacity={0.15} />
            </G>
          )}
          <Path d="M8 8l2 4h4l2-4" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={focused ? 1 : 0.5} />
          <Circle cx="12" cy="15" r="2" fill={color} opacity={focused ? 0.6 : 0.3} />
        </Svg>
      );
    default:
      return null;
  }
}
