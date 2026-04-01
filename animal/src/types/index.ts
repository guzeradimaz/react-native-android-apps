export type AnimalCategory = 'mammal' | 'bird' | 'reptile' | 'fish' | 'insect' | 'amphibian';

export type Biome = 'savanna' | 'ocean' | 'forest' | 'arctic' | 'desert' | 'mountains';

export type ConservationStatus = 'LC' | 'NT' | 'VU' | 'EN' | 'CR' | 'EW' | 'EX';

export interface AnimalStats {
  speedKmh: number;
  weightKg: number;
  heightCm: number;
  lifespanYears: number;
  dangerLevel: number;
}

export interface Animal {
  id: string;
  name: string;
  nameRu: string;
  emoji: string;
  category: AnimalCategory;
  biome: Biome;
  stats: AnimalStats;
  diet: string;
  habitat: string;
  description: string;
  funFacts: string[];
}

export interface BiomeInfo {
  id: Biome;
  name: string;
  emoji: string;
  icon: string;
}

export interface BattleResult {
  id: string;
  animalAId: string;
  animalBId: string;
  winnerId: string;
  scoreA: number;
  scoreB: number;
  timestamp: number;
}

export type ArenaPhase =
  | 'idle'
  | 'pickingA'
  | 'pickingB'
  | 'vsReveal'
  | 'comparing'
  | 'winner';

export interface QuizQuestion {
  id: number;
  mode: 'emoji' | 'description' | 'truefalse';
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  animalId?: string;
}
