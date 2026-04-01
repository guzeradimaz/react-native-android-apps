import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task, FocusSession, TaskCategory, TreeType } from './types';
import { generateId } from '../utils/id';
import { SEED_TASKS, SEED_SESSIONS } from '../data/seedData';

interface ActiveTimer {
  sessionId: string;
  startTimestamp: number;
  pausedAt: number | null;
  totalPausedMs: number;
  plannedDurationMs: number;
  pauseCount: number;
}

interface TaskStore {
  tasks: Task[];
  sessions: FocusSession[];
  activeTimer: ActiveTimer | null;

  addTask: (title: string, estimatedMinutes: number, category: TaskCategory, priority: 1 | 2 | 3, notes?: string) => Task;
  updateTask: (id: string, updates: Partial<Pick<Task, 'title' | 'estimatedMinutes' | 'category' | 'priority' | 'notes'>>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string) => void;

  startSession: (taskId: string, plannedMinutes: number, treeType: TreeType) => { session: FocusSession; treeId: string };
  pauseSession: () => boolean;
  resumeSession: () => void;
  completeSession: () => FocusSession | null;
  abandonSession: () => FocusSession | null;
  getActiveSession: () => FocusSession | undefined;
  getElapsedMs: () => number;
  getProgress: () => number;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: SEED_TASKS,
      sessions: SEED_SESSIONS,
      activeTimer: null,

      addTask: (title, estimatedMinutes, category, priority, notes) => {
        const task: Task = {
          id: generateId(),
          title,
          estimatedMinutes,
          focusedMinutes: 0,
          category,
          priority,
          status: 'active',
          notes,
          createdAt: Date.now(),
          sessions: [],
        };
        set(state => ({ tasks: [task, ...state.tasks] }));
        return task;
      },

      updateTask: (id, updates) => {
        set(state => ({
          tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates } : t),
        }));
      },

      deleteTask: (id) => {
        set(state => ({
          tasks: state.tasks.filter(t => t.id !== id),
        }));
      },

      completeTask: (id) => {
        set(state => ({
          tasks: state.tasks.map(t =>
            t.id === id ? { ...t, status: 'completed' as const, completedAt: Date.now() } : t,
          ),
        }));
      },

      startSession: (taskId, plannedMinutes, treeType) => {
        const sessionId = generateId();
        const treeId = generateId();
        const now = Date.now();

        const session: FocusSession = {
          id: sessionId,
          taskId,
          treeType,
          plannedMinutes,
          actualMinutes: 0,
          startedAt: now,
          status: 'active',
          completionPercentage: 0,
          treeId,
        };

        const timer: ActiveTimer = {
          sessionId,
          startTimestamp: now,
          pausedAt: null,
          totalPausedMs: 0,
          plannedDurationMs: plannedMinutes * 60 * 1000,
          pauseCount: 0,
        };

        set(state => ({
          sessions: [...state.sessions, session],
          activeTimer: timer,
          tasks: state.tasks.map(t =>
            t.id === taskId ? { ...t, sessions: [...t.sessions, sessionId] } : t,
          ),
        }));

        return { session, treeId };
      },

      pauseSession: () => {
        const timer = get().activeTimer;
        if (!timer || timer.pausedAt) return false;
        if (timer.pauseCount >= 3) return false;

        set({
          activeTimer: {
            ...timer,
            pausedAt: Date.now(),
            pauseCount: timer.pauseCount + 1,
          },
        });
        return true;
      },

      resumeSession: () => {
        const timer = get().activeTimer;
        if (!timer || !timer.pausedAt) return;

        const pauseDuration = Date.now() - timer.pausedAt;
        set({
          activeTimer: {
            ...timer,
            pausedAt: null,
            totalPausedMs: timer.totalPausedMs + pauseDuration,
          },
        });
      },

      completeSession: () => {
        const timer = get().activeTimer;
        if (!timer) return null;

        const elapsed = get().getElapsedMs();
        const actualMinutes = elapsed / 60000;
        const completionPercentage = Math.min(100, (elapsed / timer.plannedDurationMs) * 100);

        let updatedSession: FocusSession | null = null;

        set(state => {
          const sessions = state.sessions.map(s => {
            if (s.id === timer.sessionId) {
              updatedSession = {
                ...s,
                actualMinutes,
                completionPercentage,
                endedAt: Date.now(),
                status: 'completed' as const,
              };
              return updatedSession;
            }
            return s;
          });

          const session = updatedSession!;
          const tasks = state.tasks.map(t => {
            if (t.id === session.taskId) {
              return { ...t, focusedMinutes: t.focusedMinutes + actualMinutes };
            }
            return t;
          });

          return { sessions, tasks, activeTimer: null };
        });

        return updatedSession;
      },

      abandonSession: () => {
        const timer = get().activeTimer;
        if (!timer) return null;

        const elapsed = get().getElapsedMs();
        const actualMinutes = elapsed / 60000;
        const completionPercentage = Math.min(100, (elapsed / timer.plannedDurationMs) * 100);

        let updatedSession: FocusSession | null = null;

        set(state => {
          const sessions = state.sessions.map(s => {
            if (s.id === timer.sessionId) {
              updatedSession = {
                ...s,
                actualMinutes,
                completionPercentage,
                endedAt: Date.now(),
                status: 'abandoned' as const,
              };
              return updatedSession;
            }
            return s;
          });

          const session = updatedSession!;
          const tasks = state.tasks.map(t => {
            if (t.id === session.taskId) {
              return { ...t, focusedMinutes: t.focusedMinutes + actualMinutes };
            }
            return t;
          });

          return { sessions, tasks, activeTimer: null };
        });

        return updatedSession;
      },

      getActiveSession: () => {
        const timer = get().activeTimer;
        if (!timer) return undefined;
        return get().sessions.find(s => s.id === timer.sessionId);
      },

      getElapsedMs: () => {
        const timer = get().activeTimer;
        if (!timer) return 0;

        const now = timer.pausedAt ?? Date.now();
        return now - timer.startTimestamp - timer.totalPausedMs;
      },

      getProgress: () => {
        const timer = get().activeTimer;
        if (!timer) return 0;
        const elapsed = get().getElapsedMs();
        return Math.min(1, elapsed / timer.plannedDurationMs);
      },
    }),
    {
      name: 'task-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        tasks: state.tasks,
        sessions: state.sessions,
        activeTimer: state.activeTimer,
      }),
    },
  ),
);
