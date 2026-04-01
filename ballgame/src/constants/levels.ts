import {LevelConfig, ChallengeConfig} from '../types';

export const LEVELS: LevelConfig[] = [
  // Level 1: Tutorial — one big target right below launch zone, no obstacles
  {
    id: 1,
    name: 'First Drop',
    description: 'Tap the launch zone to drop a ball onto the target',
    maxBalls: 5,
    targets: [{x: 0.5, y: 0.5}],
    obstacles: [],
    gravity: 1,
    restitution: 0.8,
  },
  // Level 2: Ramp — ball rolls down an angled platform into target
  {
    id: 2,
    name: 'The Ramp',
    description: 'Use the ramp to guide the ball to the target',
    maxBalls: 5,
    targets: [{x: 0.8, y: 0.85}],
    obstacles: [
      {x: 0.45, y: 0.5, width: 200, height: 14, angle: 0.25},
    ],
    gravity: 1,
    restitution: 0.7,
  },
  // Level 3: Funnel — two angled walls create a funnel, target at the bottom
  {
    id: 3,
    name: 'The Funnel',
    description: 'Drop the ball through the funnel',
    maxBalls: 5,
    targets: [{x: 0.5, y: 0.85}],
    obstacles: [
      {x: 0.3, y: 0.45, width: 140, height: 14, angle: 0.4},
      {x: 0.7, y: 0.45, width: 140, height: 14, angle: -0.4},
    ],
    gravity: 1,
    restitution: 0.75,
  },
  // Level 4: Split — wall in the middle, target on each side
  {
    id: 4,
    name: 'Split Decision',
    description: 'Hit both targets — one on each side of the wall',
    maxBalls: 6,
    targets: [
      {x: 0.25, y: 0.8},
      {x: 0.75, y: 0.8},
    ],
    obstacles: [
      {x: 0.5, y: 0.6, width: 14, height: 200, angle: 0},
    ],
    gravity: 1,
    restitution: 0.8,
  },
  // Level 5: Zigzag shelves — ball bounces down alternating platforms
  {
    id: 5,
    name: 'Zigzag',
    description: 'Bounce down the shelves to reach the target',
    maxBalls: 8,
    targets: [{x: 0.5, y: 0.9}],
    obstacles: [
      {x: 0.7, y: 0.3, width: 160, height: 14, angle: -0.15},
      {x: 0.3, y: 0.5, width: 160, height: 14, angle: 0.15},
      {x: 0.7, y: 0.7, width: 160, height: 14, angle: -0.15},
    ],
    gravity: 1,
    restitution: 0.6,
  },
  // Level 6: The Gap — platform with a narrow gap, target below it
  {
    id: 6,
    name: 'Thread the Needle',
    description: 'Drop the ball through the narrow gap',
    maxBalls: 8,
    targets: [{x: 0.5, y: 0.85}],
    obstacles: [
      {x: 0.25, y: 0.5, width: 140, height: 14, angle: 0},
      {x: 0.78, y: 0.5, width: 140, height: 14, angle: 0},
    ],
    gravity: 1,
    restitution: 0.7,
  },
  // Level 7: Cascade — three targets at different heights, platforms guide the ball
  {
    id: 7,
    name: 'Cascade',
    description: 'Hit all three targets as the ball cascades down',
    maxBalls: 10,
    targets: [
      {x: 0.2, y: 0.35},
      {x: 0.8, y: 0.55},
      {x: 0.3, y: 0.85},
    ],
    obstacles: [
      {x: 0.5, y: 0.42, width: 120, height: 14, angle: 0.3},
      {x: 0.5, y: 0.65, width: 120, height: 14, angle: -0.3},
    ],
    gravity: 1.1,
    restitution: 0.75,
  },
  // Level 8: Fortress — target surrounded by obstacles, need to bounce over
  {
    id: 8,
    name: 'The Fortress',
    description: 'Break into the fortress to hit the target',
    maxBalls: 10,
    targets: [{x: 0.5, y: 0.75}],
    obstacles: [
      // Roof
      {x: 0.5, y: 0.55, width: 160, height: 14, angle: 0},
      // Left wall
      {x: 0.33, y: 0.7, width: 14, height: 100, angle: 0},
      // Right wall
      {x: 0.67, y: 0.7, width: 14, height: 100, angle: 0},
    ],
    gravity: 1,
    restitution: 0.85,
  },
  // Level 9: Pinball — bumpers and multiple targets
  {
    id: 9,
    name: 'Pinball',
    description: 'Hit all targets in the pinball arena',
    maxBalls: 12,
    targets: [
      {x: 0.3, y: 0.6},
      {x: 0.7, y: 0.6},
      {x: 0.5, y: 0.85},
    ],
    obstacles: [
      // Bumpers (small squares acting as pegs)
      {x: 0.35, y: 0.35, width: 30, height: 30, angle: 0.785},
      {x: 0.65, y: 0.35, width: 30, height: 30, angle: 0.785},
      {x: 0.5, y: 0.5, width: 30, height: 30, angle: 0.785},
      // Side ramps
      {x: 0.15, y: 0.75, width: 80, height: 14, angle: 0.4},
      {x: 0.85, y: 0.75, width: 80, height: 14, angle: -0.4},
    ],
    gravity: 1.2,
    restitution: 0.9,
  },
  // Level 10: Grand Finale — complex layout with all mechanics
  {
    id: 10,
    name: 'Grand Finale',
    description: 'Master all skills to conquer the final level',
    maxBalls: 15,
    targets: [
      {x: 0.15, y: 0.45},
      {x: 0.85, y: 0.45},
      {x: 0.5, y: 0.7},
      {x: 0.5, y: 0.92},
    ],
    obstacles: [
      // Top funnel
      {x: 0.3, y: 0.28, width: 120, height: 14, angle: 0.35},
      {x: 0.7, y: 0.28, width: 120, height: 14, angle: -0.35},
      // Mid platforms
      {x: 0.35, y: 0.55, width: 100, height: 14, angle: -0.2},
      {x: 0.65, y: 0.55, width: 100, height: 14, angle: 0.2},
      // Bottom guard
      {x: 0.35, y: 0.8, width: 80, height: 14, angle: 0.3},
      {x: 0.65, y: 0.8, width: 80, height: 14, angle: -0.3},
    ],
    gravity: 1,
    restitution: 0.8,
  },
];

export const CHALLENGES: ChallengeConfig[] = [
  {
    id: 1,
    name: 'Sharpshooter',
    description: 'Hit the target on Level 1 with just 1 ball',
    levelId: 1,
    condition: 'max_balls',
    value: 1,
    stars: 0,
  },
  {
    id: 2,
    name: 'Ramp Master',
    description: 'Complete The Ramp with 2 balls or less',
    levelId: 2,
    condition: 'max_balls',
    value: 2,
    stars: 0,
  },
  {
    id: 3,
    name: 'Split Expert',
    description: 'Hit both targets on Split Decision',
    levelId: 4,
    condition: 'hit_all_targets',
    value: 2,
    stars: 0,
  },
  {
    id: 4,
    name: 'Pinball Wizard',
    description: 'Hit all targets in Pinball',
    levelId: 9,
    condition: 'hit_all_targets',
    value: 3,
    stars: 0,
  },
  {
    id: 5,
    name: 'Grand Master',
    description: 'Hit all 4 targets on Grand Finale',
    levelId: 10,
    condition: 'hit_all_targets',
    value: 4,
    stars: 0,
  },
];
