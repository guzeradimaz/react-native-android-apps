import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {AudioLibraryScreen} from '@/screens/audio/AudioLibraryScreen';
import type {PlayerStackParamList} from '@/types/navigation';

const Stack = createNativeStackNavigator<PlayerStackParamList>();

export function PlayerStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="AudioLibrary" component={AudioLibraryScreen} />
    </Stack.Navigator>
  );
}
