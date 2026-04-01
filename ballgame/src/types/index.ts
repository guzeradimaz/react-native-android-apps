import Matter from 'matter-js';

export interface BallEntity {
  body: Matter.Body;
  radius: number;
  color: string;
  renderer: React.ComponentType<any>;
}

export interface WallEntity {
  body: Matter.Body;
  size: [number, number];
  renderer: React.ComponentType<any>;
}

export interface ObstacleEntity {
  body: Matter.Body;
  size: [number, number];
  color: string;
  renderer: React.ComponentType<any>;
}

export interface TargetEntity {
  body: Matter.Body;
  radius: number;
  hit: boolean;
  renderer: React.ComponentType<any>;
}

export interface PhysicsEntity {
  engine: Matter.Engine;
  world: Matter.World;
}

export type GameEntities = {
  physics: PhysicsEntity;
  [key: string]: BallEntity | WallEntity | ObstacleEntity | TargetEntity | PhysicsEntity;
};

export interface LevelConfig {
  id: number;
  name: string;
  description: string;
  maxBalls: number;
  targets: Array<{x: number; y: number}>;
  obstacles: Array<{x: number; y: number; width: number; height: number; angle?: number}>;
  gravity: number;
  restitution: number;
}

export interface ChallengeConfig {
  id: number;
  name: string;
  description: string;
  levelId: number;
  condition: 'hit_all_targets' | 'score_threshold' | 'max_balls' | 'max_bounces';
  value: number;
  stars: number;
}

export interface GameStats {
  ballsLaunched: number;
  targetsHit: number;
  bestScore: number;
  totalScore: number;
  challengeStars: Record<number, number>;
}

export interface AppSettings {
  darkMode: boolean;
}
