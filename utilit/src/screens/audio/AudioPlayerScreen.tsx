import React, {useCallback} from 'react';
import {View, StyleSheet, Pressable} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {
  ArrowLeft,
  Play,
  Pause,
  Rewind,
  FastForward,
  MusicNote,
  X,
} from 'phosphor-react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Text} from '@/components/ui/Text';
import {IconButton} from '@/components/ui/IconButton';
import {ProgressBar} from '@/components/ui/ProgressBar';
import {useTheme, fileTypeColors} from '@/theme';
import {useAudioPlayer} from '@/hooks/useAudioPlayer';
import {formatDuration} from '@/utils/formatters';

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export function AudioPlayerScreen() {
  const {colors, isDark} = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const {
    currentTrack,
    isPlaying,
    position,
    duration,
    speed,
    togglePlayPause,
    skipForward,
    skipBackward,
    changeSpeed,
    stop,
  } = useAudioPlayer();

  const progress = duration > 0 ? (position / duration) * 100 : 0;

  const handleClose = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleStop = useCallback(async () => {
    await stop();
    navigation.goBack();
  }, [stop, navigation]);

  const cycleSpeed = useCallback(() => {
    const currentIndex = SPEED_OPTIONS.indexOf(speed);
    const nextIndex = (currentIndex + 1) % SPEED_OPTIONS.length;
    changeSpeed(SPEED_OPTIONS[nextIndex]);
  }, [speed, changeSpeed]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background.primary,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}>
      {/* Header */}
      <View style={styles.header}>
        <IconButton
          icon={<ArrowLeft size={24} color={colors.text.primary} />}
          onPress={handleClose}
          size={36}
        />
        <Text variant="caption" color={colors.text.secondary}>
          Now Playing
        </Text>
        <IconButton
          icon={<X size={24} color={colors.text.secondary} />}
          onPress={handleStop}
          size={36}
        />
      </View>

      {/* Album Art / Icon */}
      <View style={styles.artContainer}>
        <View
          style={[
            styles.artPlaceholder,
            {
              backgroundColor: isDark
                ? fileTypeColors.audio.tintDark
                : fileTypeColors.audio.tintLight,
            },
          ]}>
          <MusicNote
            size={80}
            color={fileTypeColors.audio.primary}
            weight="duotone"
          />
        </View>
      </View>

      {/* Track Info */}
      <View style={styles.trackInfo}>
        <Text variant="title2" align="center" numberOfLines={2}>
          {currentTrack?.title ?? 'No Track'}
        </Text>
        <Text
          variant="callout"
          color={colors.text.secondary}
          align="center"
          style={{marginTop: 4}}>
          {currentTrack?.artist ?? 'Unknown Artist'}
        </Text>
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <ProgressBar progress={progress} height={4} />
        <View style={styles.timeRow}>
          <Text variant="caption" color={colors.text.secondary}>
            {formatDuration(position)}
          </Text>
          <Text variant="caption" color={colors.text.secondary}>
            {duration > 0 ? `-${formatDuration(duration - position)}` : '0:00'}
          </Text>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <IconButton
          icon={<Rewind size={24} color={colors.text.primary} />}
          onPress={() => skipBackward(15)}
          size={48}
        />
        <Pressable
          onPress={togglePlayPause}
          style={({pressed}) => [
            styles.playButton,
            {
              backgroundColor: colors.accent,
              transform: [{scale: pressed ? 0.92 : 1}],
            },
          ]}>
          {isPlaying ? (
            <Pause size={32} color="#FFFFFF" weight="fill" />
          ) : (
            <Play size={32} color="#FFFFFF" weight="fill" />
          )}
        </Pressable>
        <IconButton
          icon={<FastForward size={24} color={colors.text.primary} />}
          onPress={() => skipForward(15)}
          size={48}
        />
      </View>

      {/* Speed control */}
      <Pressable onPress={cycleSpeed} style={styles.speedButton}>
        <Text variant="caption" color={colors.accent}>
          {speed}x
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  artContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 48,
  },
  artPlaceholder: {
    width: 240,
    height: 240,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackInfo: {
    paddingHorizontal: 32,
    marginBottom: 24,
  },
  progressContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
    marginBottom: 24,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  speedButton: {
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(37,99,235,0.3)',
    marginBottom: 16,
  },
});
