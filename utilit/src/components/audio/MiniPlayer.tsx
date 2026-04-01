import React from 'react';
import {View, Pressable, StyleSheet, NativeModules} from 'react-native';
import {Play, Pause, X} from 'phosphor-react-native';
import {Text} from '@/components/ui/Text';
import {useTheme} from '@/theme';
import {useAudioStore} from '@/stores/useAudioStore';

const {AudioPlayerModule} = NativeModules;

interface Props {
  onPress: () => void;
  onStop: () => void;
}

export function MiniPlayer({onPress, onStop}: Props) {
  const {colors, isDark} = useTheme();
  const {currentTrack, isPlaying, position, duration} = useAudioStore();

  if (!currentTrack) {
    return null;
  }

  const progress = duration > 0 ? (position / duration) * 100 : 0;

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor: isDark ? '#2C2C2E' : '#FFFFFF',
          borderTopColor: colors.border.default,
        },
      ]}>
      {/* Progress bar at top */}
      <View
        style={[
          styles.progressTrack,
          {backgroundColor: colors.border.default},
        ]}>
        <View
          style={[
            styles.progressFill,
            {width: `${progress}%`, backgroundColor: colors.accent},
          ]}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.trackInfo}>
          <Text variant="bodyEmphasis" numberOfLines={1}>
            {currentTrack.title}
          </Text>
          <Text variant="caption" color={colors.text.secondary} numberOfLines={1}>
            {currentTrack.artist ?? 'Unknown Artist'}
          </Text>
        </View>

        <Pressable
          onPress={async () => {
            try {
              if (isPlaying) {
                await AudioPlayerModule.pause();
                useAudioStore.getState().setIsPlaying(false);
              } else {
                await AudioPlayerModule.play();
                useAudioStore.getState().setIsPlaying(true);
              }
            } catch {}
          }}
          style={styles.playButton}>
          {isPlaying ? (
            <Pause size={20} color={colors.text.primary} weight="fill" />
          ) : (
            <Play size={20} color={colors.text.primary} weight="fill" />
          )}
        </Pressable>

        <Pressable onPress={onStop} style={styles.closeButton}>
          <X size={18} color={colors.text.tertiary} />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 0.5,
    elevation: 4,
  },
  progressTrack: {
    height: 2,
    width: '100%',
  },
  progressFill: {
    height: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  trackInfo: {
    flex: 1,
    marginRight: 12,
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
});
