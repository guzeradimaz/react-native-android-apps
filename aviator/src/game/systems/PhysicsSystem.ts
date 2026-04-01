import {
  LANE_POSITIONS,
  LANE_SWITCH_SPEED,
  SWIPE_THRESHOLD,
  SCREEN_WIDTH,
  LANE_COUNT,
} from '../constants';
import {GameEngineUpdateEventOptionType} from 'react-native-game-engine';

const LaneMovementSystem = (
  entities: any,
  {touches}: GameEngineUpdateEventOptionType,
) => {
  const plane = entities.plane;

  // Detect swipe or tap for lane switching
  for (const t of touches) {
    if (t.type === 'move' && !plane.swipeProcessed) {
      const dx = t.delta?.pageX ?? 0;
      if (dx > SWIPE_THRESHOLD) {
        // Swipe right
        plane.currentLane = Math.min(plane.currentLane + 1, LANE_COUNT - 1);
        plane.targetX = LANE_POSITIONS[plane.currentLane];
        plane.swipeProcessed = true;
      } else if (dx < -SWIPE_THRESHOLD) {
        // Swipe left
        plane.currentLane = Math.max(plane.currentLane - 1, 0);
        plane.targetX = LANE_POSITIONS[plane.currentLane];
        plane.swipeProcessed = true;
      }
    }
    if (t.type === 'end') {
      plane.swipeProcessed = false;
    }
    if (t.type === 'press' && !plane.swipeProcessed) {
      const tapX = t.event?.pageX ?? 0;
      if (tapX < SCREEN_WIDTH / 2) {
        plane.currentLane = Math.max(plane.currentLane - 1, 0);
      } else {
        plane.currentLane = Math.min(plane.currentLane + 1, LANE_COUNT - 1);
      }
      plane.targetX = LANE_POSITIONS[plane.currentLane];
    }
  }

  // Smooth interpolation toward target lane
  const diff = plane.targetX - plane.position.x;
  if (Math.abs(diff) > 1) {
    plane.position.x += diff > 0 ? LANE_SWITCH_SPEED : -LANE_SWITCH_SPEED;
    // Clamp if we overshoot
    if (
      (diff > 0 && plane.position.x > plane.targetX) ||
      (diff < 0 && plane.position.x < plane.targetX)
    ) {
      plane.position.x = plane.targetX;
    }
  } else {
    plane.position.x = plane.targetX;
  }

  return entities;
};

export default LaneMovementSystem;
