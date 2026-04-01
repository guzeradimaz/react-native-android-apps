import React from 'react';
import {View} from 'react-native';

interface TargetProps {
  body: {position: {x: number; y: number}};
  radius: number;
  hit: boolean;
}

export const Target: React.FC<TargetProps> = ({body, radius, hit}) => {
  const x = body.position.x - radius;
  const y = body.position.y - radius;
  const diameter = radius * 2;

  if (hit) {
    return (
      <View
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: diameter,
          height: diameter,
          borderRadius: radius,
          backgroundColor: '#4caf5030',
          borderWidth: 2,
          borderColor: '#4caf50',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {/* Checkmark made of two rotated views */}
        <View style={{width: diameter * 0.4, height: diameter * 0.4, justifyContent: 'center', alignItems: 'center'}}>
          <View style={{
            width: diameter * 0.25,
            height: diameter * 0.12,
            borderBottomWidth: 3,
            borderLeftWidth: 3,
            borderColor: '#4caf50',
            transform: [{rotate: '-45deg'}],
          }} />
        </View>
      </View>
    );
  }

  return (
    <View
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: diameter,
        height: diameter,
        borderRadius: radius,
        backgroundColor: '#f5a62318',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      {/* Outer ring */}
      <View
        style={{
          position: 'absolute',
          width: diameter,
          height: diameter,
          borderRadius: radius,
          borderWidth: 2.5,
          borderColor: '#f5a623',
        }}
      />
      {/* Middle ring */}
      <View
        style={{
          width: diameter * 0.6,
          height: diameter * 0.6,
          borderRadius: diameter * 0.3,
          borderWidth: 2,
          borderColor: '#e94560',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {/* Bullseye center */}
        <View
          style={{
            width: diameter * 0.25,
            height: diameter * 0.25,
            borderRadius: diameter * 0.125,
            backgroundColor: '#e94560',
          }}
        />
      </View>
    </View>
  );
};
