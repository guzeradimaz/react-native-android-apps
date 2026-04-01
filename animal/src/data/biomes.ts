import {Biome, BiomeInfo} from '@/types';

export const biomes: BiomeInfo[] = [
  {id: 'savanna', name: 'Savanna', emoji: '🌅', icon: 'savanna'},
  {id: 'ocean', name: 'Ocean', emoji: '🌊', icon: 'ocean'},
  {id: 'forest', name: 'Forest', emoji: '🌲', icon: 'forest'},
  {id: 'arctic', name: 'Arctic', emoji: '❄️', icon: 'arctic'},
  {id: 'desert', name: 'Desert', emoji: '🏜️', icon: 'desert'},
  {id: 'mountains', name: 'Mountains', emoji: '🏔️', icon: 'mountains'},
];

export const biomesMap = new Map(biomes.map(b => [b.id, b]));

export const categoryNames: Record<string, string> = {
  mammal: 'Mammal',
  bird: 'Bird',
  reptile: 'Reptile',
  fish: 'Fish',
  insect: 'Insect',
  amphibian: 'Amphibian',
};
