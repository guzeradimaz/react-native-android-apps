import {create} from 'zustand';
import type {AudioTrack} from '@/types/audio';

interface AudioState {
  currentTrack: AudioTrack | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  speed: number;
  queue: AudioTrack[];

  setCurrentTrack: (track: AudioTrack | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setPosition: (position: number) => void;
  setDuration: (duration: number) => void;
  setSpeed: (speed: number) => void;
  setQueue: (queue: AudioTrack[]) => void;
  reset: () => void;
}

export const useAudioStore = create<AudioState>()(set => ({
  currentTrack: null,
  isPlaying: false,
  position: 0,
  duration: 0,
  speed: 1,
  queue: [],

  setCurrentTrack: track => set({currentTrack: track}),
  setIsPlaying: playing => set({isPlaying: playing}),
  setPosition: position => set({position}),
  setDuration: duration => set({duration}),
  setSpeed: speed => set({speed}),
  setQueue: queue => set({queue}),
  reset: () =>
    set({
      currentTrack: null,
      isPlaying: false,
      position: 0,
      duration: 0,
      speed: 1,
      queue: [],
    }),
}));
