import {
  LANE_POSITIONS,
  OBSTACLE_WIDTH,
  OBSTACLE_HEIGHT,
  OBSTACLE_SPAWN_INTERVAL,
  OBSTACLE_SPAWN_Y,
  SPEED_INCREMENT,
  MAX_SPEED,
  SCREEN_HEIGHT,
} from '../constants';
import {GameEngineUpdateEventOptionType} from 'react-native-game-engine';

const VARIANTS = ['cloud', 'mountain', 'building', 'plane'] as const;

const ObstacleSystem = (
  entities: any,
  _args: GameEngineUpdateEventOptionType,
) => {
  const gs = entities.gameState;
  gs.frameCount += 1;

  // Increase speed
  gs.currentSpeed = Math.min(gs.currentSpeed + SPEED_INCREMENT, MAX_SPEED);

  // Move existing obstacles down
  const obsKeys = Object.keys(entities).filter(k => k.startsWith('obstacle_'));
  for (const key of obsKeys) {
    const obs = entities[key];
    obs.position.y += gs.currentSpeed;

    // Remove if off screen
    if (obs.position.y > SCREEN_HEIGHT + 100) {
      delete entities[key];
    }
  }

  // Spawn new obstacles
  if (gs.frameCount % OBSTACLE_SPAWN_INTERVAL === 0) {
    // Pick 1 or 2 lanes to block (always leave at least 1 free)
    const laneCount = Math.random() < 0.3 ? 2 : 1;
    const lanes = shuffle([0, 1, 2]).slice(0, laneCount);

    for (const lane of lanes) {
      gs.obstacleCounter += 1;
      const variant = VARIANTS[Math.floor(Math.random() * VARIANTS.length)];
      const w = OBSTACLE_WIDTH + Math.random() * 20 - 10;
      const h = OBSTACLE_HEIGHT + Math.random() * 20 - 10;

      entities[`obstacle_${gs.obstacleCounter}`] = {
        position: {x: LANE_POSITIONS[lane], y: OBSTACLE_SPAWN_Y},
        lane,
        width: w,
        height: h,
        variant,
        passed: false,
        renderer: require('../entities/Obstacle').default,
      };
    }
  }

  return entities;
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default ObstacleSystem;
