import {useState, useEffect, useCallback} from 'react';
import {GameStats, AppSettings} from '../types';
import {StorageService} from '../services/StorageService';

export function useStats() {
  const [stats, setStats] = useState<GameStats>({
    ballsLaunched: 0,
    targetsHit: 0,
    bestScore: 0,
    totalScore: 0,
    challengeStars: {},
  });

  useEffect(() => {
    StorageService.getStats().then(setStats);
  }, []);

  const updateStats = useCallback(async (update: Partial<GameStats>) => {
    const updated = await StorageService.updateStats(update);
    setStats(updated);
    return updated;
  }, []);

  const refresh = useCallback(async () => {
    const s = await StorageService.getStats();
    setStats(s);
  }, []);

  return {stats, updateStats, refresh};
}

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>({darkMode: true});

  useEffect(() => {
    StorageService.getSettings().then(setSettings);
  }, []);

  const updateSettings = useCallback(async (update: Partial<AppSettings>) => {
    const updated = {...settings, ...update};
    await StorageService.saveSettings(updated);
    setSettings(updated);
  }, [settings]);

  return {settings, updateSettings};
}
