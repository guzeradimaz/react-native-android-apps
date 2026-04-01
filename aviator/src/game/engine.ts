import {
  LANE_POSITIONS,
  PLANE_WIDTH,
  PLANE_HEIGHT,
  PLANE_Y,
  OBSTACLE_INITIAL_SPEED,
} from './constants';

export function createEntities() {
  return {
    background: {
      scrollOffset: 0,
      speed: OBSTACLE_INITIAL_SPEED,
      renderer: require('./entities/Background').default,
    },
    gameState: {
      frameCount: 0,
      currentSpeed: OBSTACLE_INITIAL_SPEED,
      obstacleCounter: 0,
      bonusCounter: 0,
      obstaclesPassed: 0,
    },
    plane: {
      position: {x: LANE_POSITIONS[1], y: PLANE_Y},
      targetX: LANE_POSITIONS[1],
      currentLane: 1,
      width: PLANE_WIDTH,
      height: PLANE_HEIGHT,
      swipeProcessed: false,
      zIndex: 10,
      renderer: require('./entities/Plane').default,
    },
  };
}
