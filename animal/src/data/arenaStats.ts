export interface ArenaStat {
  key: 'speedKmh' | 'weightKg' | 'heightCm' | 'lifespanYears' | 'dangerLevel';
  label: string;
  unit: string;
  icon: string;
  maxValue: number;
  higherWins: boolean;
}

export const arenaStats: ArenaStat[] = [
  {
    key: 'speedKmh',
    label: 'Speed',
    unit: ' km/h',
    icon: '⚡',
    maxValue: 130,
    higherWins: true,
  },
  {
    key: 'weightKg',
    label: 'Weight',
    unit: ' kg',
    icon: '⚖️',
    maxValue: 6000,
    higherWins: true,
  },
  {
    key: 'heightCm',
    label: 'Height',
    unit: ' cm',
    icon: '📏',
    maxValue: 600,
    higherWins: true,
  },
  {
    key: 'lifespanYears',
    label: 'Lifespan',
    unit: ' yrs',
    icon: '⏳',
    maxValue: 200,
    higherWins: true,
  },
  {
    key: 'dangerLevel',
    label: 'Danger Level',
    unit: '/10',
    icon: '☠️',
    maxValue: 10,
    higherWins: true,
  },
];
