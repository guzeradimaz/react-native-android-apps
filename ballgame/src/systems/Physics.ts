import Matter from 'matter-js';
import {GameEntities} from '../types';

export const Physics = (entities: GameEntities, {time}: {time: {delta: number}}) => {
  const engine = entities.physics.engine;
  const delta = Math.min(time.delta, 32);
  Matter.Engine.update(engine, delta);
  return entities;
};
