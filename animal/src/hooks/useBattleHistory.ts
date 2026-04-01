import {useState, useEffect, useCallback} from 'react';
import {BattleResult} from '@/types';
import {loadData, saveData} from '@/utils/storage';

const HISTORY_KEY = '@arena_history';
const MAX_HISTORY = 50;

export function useBattleHistory() {
  const [history, setHistory] = useState<BattleResult[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadData<BattleResult[]>(HISTORY_KEY, []).then(data => {
      setHistory(data);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) {
      saveData(HISTORY_KEY, history);
    }
  }, [history, loaded]);

  const addResult = useCallback((result: BattleResult) => {
    setHistory(prev => [result, ...prev].slice(0, MAX_HISTORY));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return {history, addResult, clearHistory};
}
