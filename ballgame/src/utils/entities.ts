import Matter from 'matter-js';
import {Wall} from '../components/renderers/Wall';
import {Obstacle} from '../components/renderers/Obstacle';
import {Target} from '../components/renderers/Target';
import {LevelConfig, GameEntities} from '../types';
import {WALL_THICKNESS, TARGET_RADIUS} from '../constants/physics';

export function createLevel(
  screenWidth: number,
  screenHeight: number,
  level: LevelConfig,
): GameEntities {
  const engine = Matter.Engine.create({enableSleeping: false});
  engine.gravity.y = level.gravity;
  const world = engine.world;

  // Walls
  const wallTop = Matter.Bodies.rectangle(
    screenWidth / 2, -WALL_THICKNESS / 2,
    screenWidth + WALL_THICKNESS * 2, WALL_THICKNESS,
    {isStatic: true, label: 'wall_top'},
  );
  const wallBottom = Matter.Bodies.rectangle(
    screenWidth / 2, screenHeight + WALL_THICKNESS / 2,
    screenWidth + WALL_THICKNESS * 2, WALL_THICKNESS,
    {isStatic: true, label: 'wall_bottom'},
  );
  const wallLeft = Matter.Bodies.rectangle(
    -WALL_THICKNESS / 2, screenHeight / 2,
    WALL_THICKNESS, screenHeight + WALL_THICKNESS * 2,
    {isStatic: true, label: 'wall_left'},
  );
  const wallRight = Matter.Bodies.rectangle(
    screenWidth + WALL_THICKNESS / 2, screenHeight / 2,
    WALL_THICKNESS, screenHeight + WALL_THICKNESS * 2,
    {isStatic: true, label: 'wall_right'},
  );

  Matter.World.add(world, [wallTop, wallBottom, wallLeft, wallRight]);

  const entities: GameEntities = {
    physics: {engine, world},
    wall_top: {body: wallTop, size: [screenWidth + WALL_THICKNESS * 2, WALL_THICKNESS] as [number, number], renderer: Wall},
    wall_bottom: {body: wallBottom, size: [screenWidth + WALL_THICKNESS * 2, WALL_THICKNESS] as [number, number], renderer: Wall},
    wall_left: {body: wallLeft, size: [WALL_THICKNESS, screenHeight + WALL_THICKNESS * 2] as [number, number], renderer: Wall},
    wall_right: {body: wallRight, size: [WALL_THICKNESS, screenHeight + WALL_THICKNESS * 2] as [number, number], renderer: Wall},
  };

  // Obstacles
  level.obstacles.forEach((obs, i) => {
    const body = Matter.Bodies.rectangle(
      obs.x * screenWidth,
      obs.y * screenHeight,
      obs.width,
      obs.height,
      {
        isStatic: true,
        angle: obs.angle || 0,
        label: `obstacle_${i}`,
      },
    );
    Matter.World.add(world, body);
    entities[`obstacle_${i}`] = {
      body,
      size: [obs.width, obs.height] as [number, number],
      color: '#0f3460',
      renderer: Obstacle,
    };
  });

  // Targets
  level.targets.forEach((tgt, i) => {
    const body = Matter.Bodies.circle(
      tgt.x * screenWidth,
      tgt.y * screenHeight,
      TARGET_RADIUS,
      {
        isStatic: true,
        isSensor: true,
        label: `target_${i}`,
      },
    );
    Matter.World.add(world, body);
    entities[`target_${i}`] = {
      body,
      radius: TARGET_RADIUS,
      hit: false,
      renderer: Target,
    };
  });

  return entities;
}

export function createSandbox(
  screenWidth: number,
  screenHeight: number,
  gravity: number,
): GameEntities {
  const engine = Matter.Engine.create({enableSleeping: false});
  engine.gravity.y = gravity;
  const world = engine.world;

  const wallTop = Matter.Bodies.rectangle(
    screenWidth / 2, -WALL_THICKNESS / 2,
    screenWidth + WALL_THICKNESS * 2, WALL_THICKNESS,
    {isStatic: true, label: 'wall_top'},
  );
  const wallBottom = Matter.Bodies.rectangle(
    screenWidth / 2, screenHeight + WALL_THICKNESS / 2,
    screenWidth + WALL_THICKNESS * 2, WALL_THICKNESS,
    {isStatic: true, label: 'wall_bottom'},
  );
  const wallLeft = Matter.Bodies.rectangle(
    -WALL_THICKNESS / 2, screenHeight / 2,
    WALL_THICKNESS, screenHeight + WALL_THICKNESS * 2,
    {isStatic: true, label: 'wall_left'},
  );
  const wallRight = Matter.Bodies.rectangle(
    screenWidth + WALL_THICKNESS / 2, screenHeight / 2,
    WALL_THICKNESS, screenHeight + WALL_THICKNESS * 2,
    {isStatic: true, label: 'wall_right'},
  );

  Matter.World.add(world, [wallTop, wallBottom, wallLeft, wallRight]);

  return {
    physics: {engine, world},
    wall_top: {body: wallTop, size: [screenWidth + WALL_THICKNESS * 2, WALL_THICKNESS] as [number, number], renderer: Wall},
    wall_bottom: {body: wallBottom, size: [screenWidth + WALL_THICKNESS * 2, WALL_THICKNESS] as [number, number], renderer: Wall},
    wall_left: {body: wallLeft, size: [WALL_THICKNESS, screenHeight + WALL_THICKNESS * 2] as [number, number], renderer: Wall},
    wall_right: {body: wallRight, size: [WALL_THICKNESS, screenHeight + WALL_THICKNESS * 2] as [number, number], renderer: Wall},
  };
}
