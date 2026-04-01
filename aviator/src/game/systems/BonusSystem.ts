import {
  LANE_POSITIONS,
  BONUS_SIZE,
  BONUS_SPAWN_INTERVAL,
  BONUS_SPAWN_Y,
  SCREEN_HEIGHT,
} from '../constants';
import {GameEngineUpdateEventOptionType} from 'react-native-game-engine';

const BonusSystem = (
  entities: any,
  _args: GameEngineUpdateEventOptionType,
) => {
  const gs = entities.gameState;

  // Move existing bonuses down
  const bonusKeys = Object.keys(entities).filter(k => k.startsWith('bonus_'));
  for (const key of bonusKeys) {
    const bonus = entities[key];
    bonus.position.y += gs.currentSpeed;

    // Remove if collected or off screen
    if (bonus.collected || bonus.position.y > SCREEN_HEIGHT + 50) {
      delete entities[key];
    }
  }

  // Spawn new bonuses
  if (gs.frameCount % BONUS_SPAWN_INTERVAL === 0) {
    const pattern = Math.random();

    if (pattern < 0.4) {
      // Single coin
      const lane = Math.floor(Math.random() * 3);
      spawnBonus(entities, gs, lane, 'coin');
    } else if (pattern < 0.7) {
      // Row of 3 coins
      for (let lane = 0; lane < 3; lane++) {
        spawnBonus(entities, gs, lane, 'coin');
      }
    } else if (pattern < 0.9) {
      // Line of coins in one lane
      const lane = Math.floor(Math.random() * 3);
      for (let i = 0; i < 3; i++) {
        gs.bonusCounter += 1;
        entities[`bonus_${gs.bonusCounter}`] = {
          position: {x: LANE_POSITIONS[lane], y: BONUS_SPAWN_Y - i * 40},
          lane,
          size: BONUS_SIZE,
          variant: 'coin' as const,
          value: 1,
          collected: false,
          renderer: require('../entities/Bonus').default,
        };
      }
    } else {
      // Star (rare, worth more)
      const lane = Math.floor(Math.random() * 3);
      spawnBonus(entities, gs, lane, 'star');
    }
  }

  return entities;
};

function spawnBonus(entities: any, gs: any, lane: number, variant: 'coin' | 'star') {
  gs.bonusCounter += 1;
  entities[`bonus_${gs.bonusCounter}`] = {
    position: {x: LANE_POSITIONS[lane], y: BONUS_SPAWN_Y},
    lane,
    size: BONUS_SIZE,
    variant,
    value: variant === 'star' ? 5 : 1,
    collected: false,
    renderer: require('../entities/Bonus').default,
  };
}

export default BonusSystem;
