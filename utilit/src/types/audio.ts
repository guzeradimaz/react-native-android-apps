export interface AudioTrack {
  id: string;
  title: string;
  artist?: string;
  duration: number;
  filePath: string;
  artworkUri?: string;
}

export interface PlaybackState {
  isPlaying: boolean;
  currentTrack: AudioTrack | null;
  position: number;
  duration: number;
  speed: number;
}
