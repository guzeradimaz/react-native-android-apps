import React, {useCallback} from 'react';
import {View, NativeModules} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';

const {AudioPlayerModule} = NativeModules;
import {MainTabNavigator} from './MainTabNavigator';
import {PDFReaderScreen} from '@/screens/reader/PDFReaderScreen';
import {AudioPlayerScreen} from '@/screens/audio/AudioPlayerScreen';
import {SettingsScreen} from '@/screens/settings/SettingsScreen';
import {MiniPlayer} from '@/components/audio/MiniPlayer';
import {useAudioStore} from '@/stores/useAudioStore';
import type {RootStackParamList} from '@/types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

function MainWithMiniPlayer() {
  const navigation = useNavigation<any>();
  const {currentTrack, reset} = useAudioStore();

  const handleOpenPlayer = useCallback(() => {
    if (currentTrack) {
      navigation.navigate('AudioPlayer', {
        fileId: currentTrack.id,
        filePath: currentTrack.filePath,
      });
    }
  }, [currentTrack, navigation]);

  const handleStop = useCallback(async () => {
    try {
      await AudioPlayerModule.release();
    } catch {}
    reset();
  }, [reset]);

  return (
    <View style={{flex: 1}}>
      <MainTabNavigator />
      {currentTrack && (
        <MiniPlayer onPress={handleOpenPlayer} onStop={handleStop} />
      )}
    </View>
  );
}

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="MainTabs" component={MainWithMiniPlayer} />
      <Stack.Screen
        name="PDFReader"
        component={PDFReaderScreen}
        options={{
          presentation: 'fullScreenModal',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen
        name="AudioPlayer"
        component={AudioPlayerScreen}
        options={{
          presentation: 'fullScreenModal',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{presentation: 'modal'}}
      />
    </Stack.Navigator>
  );
}
