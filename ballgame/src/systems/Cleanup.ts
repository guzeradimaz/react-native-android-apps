import Matter from 'matter-js';
import {GameEntities} from '../types';

const SPEED_THRESHOLD = 0.3;
const SETTLED_FRAMES = 90; // ~1.5 seconds at 60fps
const settledCounters: Record<string, number> = {};
let exhaustedDispatched = false;

export function resetCleanup() {
  Object.keys(settledCounters).forEach(k => delete settledCounters[k]);
  exhaustedDispatched = false;
}

export const Cleanup = (
  entities: GameEntities,
  {screen, dispatch}: {screen: {width: number; height: number}; dispatch: (event: any) => void},
) => {
  const margin = 100;
  const keysToRemove: string[] = [];
  const maxBalls = (entities as any)._maxBalls as number | undefined;
  let ballCount = 0;
  let allSettled = true;

  Object.keys(entities).forEach((key) => {
    if (!key.startsWith('ball_')) {
      return;
    }

    ballCount++;
    const entity = entities[key] as any;
    if (!entity.body) {
      return;
    }

    const {x, y} = entity.body.position;
    const speed = entity.body.speed;

    // Remove balls that left the screen
    if (
      x < -margin ||
      x > screen.width + margin ||
      y < -margin ||
      y > screen.height + margin
    ) {
      keysToRemove.push(key);
      return;
    }

    // Track settled balls (nearly stopped)
    if (speed < SPEED_THRESHOLD) {
      settledCounters[key] = (settledCounters[key] || 0) + 1;
      if (settledCounters[key] < SETTLED_FRAMES) {
        allSettled = false;
      }
    } else {
      settledCounters[key] = 0;
      allSettled = false;
    }
  });

  keysToRemove.forEach((key) => {
    const entity = entities[key] as any;
    Matter.World.remove(entities.physics.world, entity.body);
    delete entities[key];
    delete settledCounters[key];
    ballCount--;
  });

  // Check if level should auto-reset:
  // All balls from limit have been spawned, and either no balls left or all remaining are settled
  const allSpawned = (entities as any)._allBallsSpawned === true;
  if (allSpawned && !exhaustedDispatched) {
    if (ballCount === 0 || (allSettled && ballCount > 0)) {
      exhaustedDispatched = true;
      dispatch({type: 'balls_exhausted'});
    }
  }

  return entities;
};
