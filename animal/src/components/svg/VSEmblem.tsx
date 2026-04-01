import React from 'react';
import Svg, {Text as SvgText, Defs, LinearGradient, Stop} from 'react-native-svg';

interface VSEmblemProps {
  size?: number;
}

export function VSEmblem({size = 80}: VSEmblemProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      <Defs>
        <LinearGradient id="vsGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#C04040" />
          <Stop offset="1" stopColor="#D47A38" />
        </LinearGradient>
      </Defs>
      <SvgText
        x="40"
        y="52"
        textAnchor="middle"
        fontWeight="900"
        fontSize="38"
        fill="url(#vsGrad)">
        VS
      </SvgText>
    </Svg>
  );
}
