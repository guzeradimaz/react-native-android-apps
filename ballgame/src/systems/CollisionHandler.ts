import Matter from 'matter-js';
import {GameEntities} from '../types';
import {POINTS_PER_TARGET} from '../constants/physics';

let collisionListenerAdded = false;
let pendingTargetHits: string[] = [];

export function setupCollisionListener(engine: Matter.Engine) {
  if (collisionListenerAdded) {
    return;
  }
  collisionListenerAdded = true;

  Matter.Events.on(engine, 'collisionStart', (event) => {
    event.pairs.forEach((pair) => {
      const {bodyA, bodyB} = pair;

      if (bodyA.label?.startsWith('target_') && bodyA.isSensor) {
        pendingTargetHits.push(bodyA.label);
      }
      if (bodyB.label?.startsWith('target_') && bodyB.isSensor) {
        pendingTargetHits.push(bodyB.label);
      }
    });
  });
}

export function resetCollisionListener() {
  collisionListenerAdded = false;
  pendingTargetHits = [];
}

export const CollisionHandler = (
  entities: GameEntities,
  {dispatch}: {dispatch: (event: any) => void},
) => {
  if (pendingTargetHits.length > 0) {
    const hits = [...pendingTargetHits];
    pendingTargetHits = [];

    hits.forEach((targetLabel) => {
      const entityKey = targetLabel;
      const target = entities[entityKey] as any;
      if (target && !target.hit) {
        target.hit = true;
        dispatch({type: 'target_hit', points: POINTS_PER_TARGET});
      }
    });
  }

  return entities;
};
