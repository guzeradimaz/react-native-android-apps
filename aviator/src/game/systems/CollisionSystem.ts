import {GameEngineUpdateEventOptionType} from 'react-native-game-engine';

function rectsOverlap(
  ax: number, ay: number, aw: number, ah: number,
  bx: number, by: number, bw: number, bh: number,
): boolean {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

const CollisionSystem = (
  entities: any,
  {dispatch}: GameEngineUpdateEventOptionType,
) => {
  const plane = entities.plane;
  // Plane hitbox (center-based position, shrunk by 6px)
  const px = plane.position.x - plane.width / 2 + 6;
  const py = plane.position.y - plane.height / 2 + 6;
  const pw = plane.width - 12;
  const ph = plane.height - 12;

  const keys = Object.keys(entities);

  for (const key of keys) {
    // Obstacle collision -> game over
    if (key.startsWith('obstacle_')) {
      const obs = entities[key];
      const ox = obs.position.x - obs.width / 2;
      const oy = obs.position.y - obs.height / 2;

      if (rectsOverlap(px, py, pw, ph, ox, oy, obs.width, obs.height)) {
        dispatch({type: 'game-over'});
        return entities;
      }

      // Track passed obstacles
      if (!obs.passed && obs.position.y > plane.position.y + plane.height) {
        obs.passed = true;
        dispatch({type: 'obstacle-passed'});
      }
    }

    // Bonus collision -> collect
    if (key.startsWith('bonus_')) {
      const bonus = entities[key];
      if (bonus.collected) continue;

      const bx = bonus.position.x - bonus.size / 2;
      const by = bonus.position.y - bonus.size / 2;

      if (rectsOverlap(px, py, pw, ph, bx, by, bonus.size, bonus.size)) {
        bonus.collected = true;
        dispatch({type: 'bonus', value: bonus.value});
      }
    }
  }

  return entities;
};

export default CollisionSystem;
