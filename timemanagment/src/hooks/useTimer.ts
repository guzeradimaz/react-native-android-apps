import { useEffect, useRef, useState, useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useTaskStore } from '../stores/useTaskStore';

export function useTimer() {
  const activeTimer = useTaskStore(s => s.activeTimer);
  const getElapsedMs = useTaskStore(s => s.getElapsedMs);
  const getProgress = useTaskStore(s => s.getProgress);
  const [tick, setTick] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isRunning = !!activeTimer && !activeTimer.pausedAt;
  const isPaused = !!activeTimer?.pausedAt;
  const isActive = !!activeTimer;

  // Tick every second for UI updates
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTick(t => t + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  // Handle app state changes
  useEffect(() => {
    const handleAppState = (state: AppStateStatus) => {
      if (state === 'active' && isRunning) {
        setTick(t => t + 1);
      }
    };

    const subscription = AppState.addEventListener('change', handleAppState);
    return () => subscription.remove();
  }, [isRunning]);

  const elapsedMs = isActive ? getElapsedMs() : 0;
  const progress = isActive ? getProgress() : 0;
  const remainingMs = isActive && activeTimer
    ? Math.max(0, activeTimer.plannedDurationMs - elapsedMs)
    : 0;
  const isCompleted = isActive && progress >= 1;

  return {
    isActive,
    isRunning,
    isPaused,
    isCompleted,
    elapsedMs,
    progress,
    remainingMs,
    totalMs: activeTimer?.plannedDurationMs ?? 0,
    pauseCount: activeTimer?.pauseCount ?? 0,
  };
}
