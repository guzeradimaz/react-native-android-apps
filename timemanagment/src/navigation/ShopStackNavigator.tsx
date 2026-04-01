import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ShopStackParamList } from './types';
import ShopScreen from '../screens/shop/ShopScreen';
import AchievementsScreen from '../screens/shop/AchievementsScreen';
import SettingsScreen from '../screens/shop/SettingsScreen';
import { Colors } from '../app/theme';

const Stack = createNativeStackNavigator<ShopStackParamList>();

export default function ShopStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.backgroundDark },
      }}
    >
      <Stack.Screen name="ShopMain" component={ShopScreen} />
      <Stack.Screen name="Achievements" component={AchievementsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
