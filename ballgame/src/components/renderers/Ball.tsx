import React from 'react';
import {View} from 'react-native';

interface BallProps {
  body: {position: {x: number; y: number}};
  radius: number;
  color: string;
}

export const Ball: React.FC<BallProps> = ({body, radius, color}) => {
  const x = body.position.x - radius;
  const y = body.position.y - radius;
  const diameter = radius * 2;

  return (
    <View
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: diameter,
        height: diameter,
        borderRadius: radius,
        backgroundColor: color,
        shadowColor: color,
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.6,
        shadowRadius: 6,
        elevation: 5,
      }}>
      {/* Highlight / shine */}
      <View
        style={{
          position: 'absolute',
          top: diameter * 0.15,
          left: diameter * 0.2,
          width: diameter * 0.3,
          height: diameter * 0.2,
          borderRadius: diameter * 0.15,
          backgroundColor: 'rgba(255,255,255,0.35)',
        }}
      />
    </View>
  );
};
