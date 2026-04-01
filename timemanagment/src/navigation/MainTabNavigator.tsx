import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from './types';
import ForestScreen from '../screens/forest/ForestScreen';
import FocusScreen from '../screens/focus/FocusScreen';
import TasksStackNavigator from './TasksStackNavigator';
import StatsScreen from '../screens/stats/StatsScreen';
import ShopStackNavigator from './ShopStackNavigator';
import CustomTabBar from './CustomTabBar';
import { Colors } from '../app/theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: Colors.backgroundDark },
      }}
    >
      <Tab.Screen name="Forest" component={ForestScreen} />
      <Tab.Screen name="Focus" component={FocusScreen} />
      <Tab.Screen name="Tasks" component={TasksStackNavigator} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Shop" component={ShopStackNavigator} />
    </Tab.Navigator>
  );
}
