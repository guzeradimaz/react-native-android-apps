import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ConverterHomeScreen} from '@/screens/converter/ConverterHomeScreen';
import {DocumentConverterScreen} from '@/screens/converter/DocumentConverterScreen';
import {AudioConverterScreen} from '@/screens/converter/AudioConverterScreen';
import {ImageConverterScreen} from '@/screens/converter/ImageConverterScreen';
import type {ConverterStackParamList} from '@/types/navigation';

const Stack = createNativeStackNavigator<ConverterStackParamList>();

export function ConverterStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="ConverterHome" component={ConverterHomeScreen} />
      <Stack.Screen name="DocumentConverter" component={DocumentConverterScreen} />
      <Stack.Screen name="AudioConverter" component={AudioConverterScreen} />
      <Stack.Screen name="ImageConverter" component={ImageConverterScreen} />
    </Stack.Navigator>
  );
}
