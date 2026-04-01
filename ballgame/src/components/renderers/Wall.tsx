import React from 'react';
import {View} from 'react-native';

interface WallProps {
  body: {position: {x: number; y: number}};
  size: [number, number];
  color?: string;
}

export const Wall: React.FC<WallProps> = ({body, size, color}) => {
  const width = size[0];
  const height = size[1];
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;

  return (
    <View
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        backgroundColor: color || '#2a2a4e',
      }}
    />
  );
};
