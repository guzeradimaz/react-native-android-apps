import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import MainTabNavigator from './MainTabNavigator';
import AddTaskModal from '../components/tasks/AddTaskModal';
import SessionCompleteModal from '../screens/focus/SessionCompleteModal';
import { Colors } from '../app/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.backgroundDark },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Group screenOptions={{ presentation: 'modal' }}>
        <Stack.Screen name="AddTaskModal" component={AddTaskModal} />
        <Stack.Screen name="SessionCompleteModal" component={SessionCompleteModal} />
      </Stack.Group>
    </Stack.Navigator>
  );
}
