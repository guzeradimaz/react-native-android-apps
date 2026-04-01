import AsyncStorage from '@react-native-async-storage/async-storage';
import {GameStats, AppSettings} from '../types';

const STATS_KEY = '@bounceforge_stats';
const SETTINGS_KEY = '@bounceforge_settings';

const DEFAULT_STATS: GameStats = {
  ballsLaunched: 0,
  targetsHit: 0,
  bestScore: 0,
  totalScore: 0,
  challengeStars: {},
};

const DEFAULT_SETTINGS: AppSettings = {
  darkMode: true,
};

export const StorageService = {
  async getStats(): Promise<GameStats> {
    try {
      const json = await AsyncStorage.getItem(STATS_KEY);
      return json ? {...DEFAULT_STATS, ...JSON.parse(json)} : DEFAULT_STATS;
    } catch {
      return DEFAULT_STATS;
    }
  },

  async saveStats(stats: GameStats): Promise<void> {
    try {
      await AsyncStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch (e) {
      if (__DEV__) {
        console.warn('Failed to save stats:', e);
      }
    }
  },

  async updateStats(update: Partial<GameStats>): Promise<GameStats> {
    const current = await this.getStats();
    const updated = {...current, ...update};
    await this.saveStats(updated);
    return updated;
  },

  async getSettings(): Promise<AppSettings> {
    try {
      const json = await AsyncStorage.getItem(SETTINGS_KEY);
      return json ? {...DEFAULT_SETTINGS, ...JSON.parse(json)} : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  async saveSettings(settings: AppSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      if (__DEV__) {
        console.warn('Failed to save settings:', e);
      }
    }
  },

  async resetAll(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STATS_KEY);
      await AsyncStorage.removeItem(SETTINGS_KEY);
    } catch (e) {
      if (__DEV__) {
        console.warn('Failed to reset storage:', e);
      }
    }
  },
};
