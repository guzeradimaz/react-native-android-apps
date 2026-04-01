import {useCallback, useEffect, useRef} from 'react';
import {NativeModules} from 'react-native';
import {useAudioStore} from '@/stores/useAudioStore';
import type {AudioTrack} from '@/types/audio';

const {AudioPlayerModule} = NativeModules;

export function useAudioPlayer() {
  const {
    currentTrack,
    isPlaying,
    position,
    duration,
    speed,
    setCurrentTrack,
    setIsPlaying,
    setPosition,
    setDuration,
    setSpeed,
    reset,
  } = useAudioStore();

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Poll position while playing
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(async () => {
        try {
          const state = await AudioPlayerModule.getPosition();
          setPosition(state.position);
          setDuration(state.duration);
          if (!state.isPlaying) {
            setIsPlaying(false);
          }
        } catch {
          // ignore
        }
      }, 500);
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
  }, [isPlaying, setPosition, setDuration, setIsPlaying]);

  const play = useCallback(
    async (track: AudioTrack) => {
      try {
        const result = await AudioPlayerModule.load(track.filePath);
        setCurrentTrack(track);
        setDuration(result.duration);
        setPosition(0);
        await AudioPlayerModule.play();
        setIsPlaying(true);
      } catch (e: any) {
        console.warn('Audio play failed:', e?.message);
      }
    },
    [setCurrentTrack, setIsPlaying, setDuration, setPosition],
  );

  const togglePlayPause = useCallback(async () => {
    try {
      if (isPlaying) {
        await AudioPlayerModule.pause();
        setIsPlaying(false);
      } else {
        await AudioPlayerModule.play();
        setIsPlaying(true);
      }
    } catch {
      // ignore
    }
  }, [isPlaying, setIsPlaying]);

  const seekTo = useCallback(
    async (pos: number) => {
      try {
        await AudioPlayerModule.seekTo(pos);
        setPosition(pos);
      } catch {
        // ignore
      }
    },
    [setPosition],
  );

  const skipForward = useCallback(
    async (seconds = 15) => {
      const newPos = Math.min(duration, position + seconds);
      await seekTo(newPos);
    },
    [position, duration, seekTo],
  );

  const skipBackward = useCallback(
    async (seconds = 15) => {
      const newPos = Math.max(0, position - seconds);
      await seekTo(newPos);
    },
    [position, seekTo],
  );

  const changeSpeed = useCallback(
    async (newSpeed: number) => {
      try {
        await AudioPlayerModule.setSpeed(newSpeed);
        setSpeed(newSpeed);
      } catch {
        // ignore
      }
    },
    [setSpeed],
  );

  const stop = useCallback(async () => {
    try {
      await AudioPlayerModule.release();
    } catch {
      // ignore
    }
    reset();
  }, [reset]);

  return {
    currentTrack,
    isPlaying,
    position,
    duration,
    speed,
    play,
    togglePlayPause,
    seekTo,
    skipForward,
    skipBackward,
    changeSpeed,
    stop,
  };
}
