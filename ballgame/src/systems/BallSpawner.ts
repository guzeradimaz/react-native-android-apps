import Matter from 'matter-js';
import {GameEntities} from '../types';
import {Ball} from '../components/renderers/Ball';
import {BALL_RADIUS, MAX_BALLS, DEFAULT_RESTITUTION, DEFAULT_FRICTION, DEFAULT_FRICTION_AIR} from '../constants/physics';
import {Colors} from '../constants/theme';

let ballCounter = 0;

export function resetBallCounter() {
  ballCounter = 0;
}

export function getBallCount(entities: GameEntities): number {
  return Object.keys(entities).filter(k => k.startsWith('ball_')).length;
}

export const BallSpawner = (
  entities: GameEntities,
  {touches, dispatch}: {touches: any[]; dispatch: (event: any) => void},
) => {
  const currentBalls = getBallCount(entities);
  const launchZone = (entities as any)._launchZone as
    | {top: number; bottom: number}
    | undefined;
  const maxBalls = (entities as any)._maxBalls as number | undefined;

  // Block spawning if level ball limit reached
  if (maxBalls !== undefined && ballCounter >= maxBalls) {
    (entities as any)._allBallsSpawned = true;
    return entities;
  }

  touches
    .filter((t: any) => t.type === 'press')
    .forEach((t: any) => {
      if (currentBalls >= MAX_BALLS) {
        return;
      }

      // Recheck limit inside loop
      if (maxBalls !== undefined && ballCounter >= maxBalls) {
        return;
      }

      const pageY = t.event.pageY;

      // If launch zone is configured, only allow spawning within it
      if (launchZone && (pageY < launchZone.top || pageY > launchZone.bottom)) {
        return;
      }

      const world = entities.physics.world;
      const colorIndex = ballCounter % Colors.dark.ballColors.length;
      const color = Colors.dark.ballColors[colorIndex];

      const ball = Matter.Bodies.circle(t.event.pageX, t.event.pageY, BALL_RADIUS, {
        restitution: DEFAULT_RESTITUTION,
        friction: DEFAULT_FRICTION,
        frictionAir: DEFAULT_FRICTION_AIR,
        density: 0.001,
        label: `ball_${ballCounter}`,
      });

      Matter.World.add(world, ball);

      const key = `ball_${ballCounter}`;
      ballCounter++;

      entities[key] = {
        body: ball,
        radius: BALL_RADIUS,
        color,
        renderer: Ball,
      };

      dispatch({type: 'ball_spawned'});
    });

  return entities;
};
