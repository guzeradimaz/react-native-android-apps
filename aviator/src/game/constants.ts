import {Dimensions} from 'react-native';

const {width, height} = Dimensions.get('window');

export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

// Lanes
export const LANE_COUNT = 3;
export const LANE_WIDTH = width / 5;
export const LANE_POSITIONS = [
  width / 2 - LANE_WIDTH,
  width / 2,
  width / 2 + LANE_WIDTH,
];
export const LANE_SWITCH_SPEED = 12;

// Plane
export const PLANE_WIDTH = 64;
export const PLANE_HEIGHT = 80;
export const PLANE_Y = height * 0.74;

// Obstacles
export const OBSTACLE_WIDTH = 50;
export const OBSTACLE_HEIGHT = 50;
export const OBSTACLE_INITIAL_SPEED = 4;
export const OBSTACLE_SPAWN_INTERVAL = 55;
export const OBSTACLE_SPAWN_Y = -80;

// Bonuses
export const BONUS_SIZE = 28;
export const BONUS_SPAWN_INTERVAL = 38;
export const BONUS_SPAWN_Y = -50;

// Speed progression
export const SPEED_INCREMENT = 0.001;
export const MAX_SPEED = 12;

// Swipe detection
export const SWIPE_THRESHOLD = 30;

// Background road lines
export const ROAD_LINE_HEIGHT = 40;
export const ROAD_LINE_GAP = 30;
export const ROAD_LINE_WIDTH = 3;
