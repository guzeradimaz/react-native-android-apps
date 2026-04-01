export function formatWeight(kg: number): string {
  if (kg >= 1000) {
    return `${(kg / 1000).toFixed(1)} t`;
  }
  if (kg < 1) {
    return `${(kg * 1000).toFixed(0)} g`;
  }
  return `${kg} kg`;
}

export function formatSpeed(kmh: number): string {
  return `${kmh} km/h`;
}

export function formatHeight(cm: number): string {
  if (cm >= 100) {
    return `${(cm / 100).toFixed(1)} m`;
  }
  return `${cm} cm`;
}

export function formatLifespan(years: number): string {
  if (years === 1) {
    return '1 year';
  }
  return `${years} years`;
}

export function formatDanger(level: number): string {
  if (level <= 2) return 'Safe';
  if (level <= 4) return 'Low';
  if (level <= 6) return 'Medium';
  if (level <= 8) return 'High';
  return 'Deadly';
}

export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
