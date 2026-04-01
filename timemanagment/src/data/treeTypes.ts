import { TreeType } from '../stores/types';

export interface TreeTypeInfo {
  type: TreeType;
  name: string;
  description: string;
  cost: number;
  unlockLevel: number;
}

export const TREE_TYPES: TreeTypeInfo[] = [
  { type: 'oak', name: 'Oak', description: 'A classic broadleaf tree', cost: 0, unlockLevel: 1 },
  { type: 'pine', name: 'Pine', description: 'A sturdy evergreen', cost: 50, unlockLevel: 2 },
  { type: 'cactus', name: 'Cactus', description: 'Thrives in tough conditions', cost: 100, unlockLevel: 3 },
  { type: 'cherry_blossom', name: 'Cherry Blossom', description: 'Beautiful pink petals', cost: 150, unlockLevel: 5 },
  { type: 'maple', name: 'Maple', description: 'Brilliant autumn colors', cost: 200, unlockLevel: 8 },
  { type: 'willow', name: 'Willow', description: 'Graceful drooping branches', cost: 250, unlockLevel: 10 },
  { type: 'bamboo', name: 'Bamboo', description: 'Tall and resilient', cost: 300, unlockLevel: 12 },
  { type: 'palm', name: 'Palm', description: 'Tropical paradise vibes', cost: 350, unlockLevel: 13 },
  { type: 'bonsai', name: 'Bonsai', description: 'The art of patience', cost: 400, unlockLevel: 15 },
  { type: 'redwood', name: 'Redwood', description: 'The mightiest of them all', cost: 500, unlockLevel: 20 },
];

export const getTreeTypeInfo = (type: TreeType): TreeTypeInfo =>
  TREE_TYPES.find(t => t.type === type) || TREE_TYPES[0];
