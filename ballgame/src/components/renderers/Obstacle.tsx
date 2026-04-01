import React from 'react';
import {View} from 'react-native';

interface ObstacleProps {
  body: {position: {x: number; y: number}; angle: number};
  size: [number, number];
  color: string;
}

export const Obstacle: React.FC<ObstacleProps> = ({body, size, color}) => {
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
        backgroundColor: color,
        borderRadius: height / 2,
        borderWidth: 1,
        borderColor: '#4a90d9',
        transform: [{rotate: `${body.angle}rad`}],
        shadowColor: '#4a90d9',
        shadowOffset: {width: 0, height: 0},
        shadowOpacity: 0.5,
        shadowRadius: 6,
        elevation: 4,
      }}
    />
  );
};
