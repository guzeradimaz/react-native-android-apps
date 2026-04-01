import {create} from 'zustand';
import type {ConversionJob} from '@/types/conversion';

interface ConverterState {
  activeJob: ConversionJob | null;
  history: ConversionJob[];

  startJob: (job: ConversionJob) => void;
  updateProgress: (jobId: string, progress: number) => void;
  completeJob: (jobId: string, outputPath: string) => void;
  failJob: (jobId: string, error: string) => void;
  clearHistory: () => void;
}

export const useConverterStore = create<ConverterState>()(set => ({
  activeJob: null,
  history: [],

  startJob: job =>
    set({activeJob: {...job, status: 'processing', progress: 0}}),

  updateProgress: (jobId, progress) =>
    set(state => {
      if (state.activeJob?.id === jobId) {
        return {activeJob: {...state.activeJob, progress}};
      }
      return state;
    }),

  completeJob: (jobId, outputPath) =>
    set(state => {
      if (state.activeJob?.id === jobId) {
        const completed = {
          ...state.activeJob,
          status: 'complete' as const,
          progress: 100,
          outputFilePath: outputPath,
        };
        return {
          activeJob: null,
          history: [completed, ...state.history].slice(0, 50),
        };
      }
      return state;
    }),

  failJob: (jobId, error) =>
    set(state => {
      if (state.activeJob?.id === jobId) {
        const failed = {
          ...state.activeJob,
          status: 'error' as const,
          error,
        };
        return {
          activeJob: null,
          history: [failed, ...state.history].slice(0, 50),
        };
      }
      return state;
    }),

  clearHistory: () => set({history: []}),
}));
