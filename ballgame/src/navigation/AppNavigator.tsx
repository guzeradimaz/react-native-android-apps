import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {PlayScreen} from '../screens/PlayScreen';
import {SandboxScreen} from '../screens/SandboxScreen';
import {ChallengesScreen} from '../screens/ChallengesScreen';
import {StatsScreen} from '../screens/StatsScreen';
import {SettingsScreen} from '../screens/SettingsScreen';
import {TabIcon} from '../components/TabIcon';
import {Colors} from '../constants/theme';
import {AppSettings} from '../types';

const Tab = createBottomTabNavigator();

interface AppNavigatorProps {
  settings: AppSettings;
  onSettingsChange: (settings: Partial<AppSettings>) => void;
}

export function AppNavigator({settings, onSettingsChange}: AppNavigatorProps) {
  const colors = settings.darkMode ? Colors.dark : Colors.light;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 4,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}>
      <Tab.Screen
        name="Play"
        options={{
          tabBarIcon: ({color, size}) => <TabIcon type="play" color={color} size={size} />,
        }}>
        {() => <PlayScreen settings={settings} />}
      </Tab.Screen>
      <Tab.Screen
        name="Sandbox"
        options={{
          tabBarIcon: ({color, size}) => <TabIcon type="sandbox" color={color} size={size} />,
        }}>
        {() => <SandboxScreen settings={settings} />}
      </Tab.Screen>
      <Tab.Screen
        name="Challenges"
        options={{
          tabBarIcon: ({color, size}) => <TabIcon type="challenges" color={color} size={size} />,
        }}>
        {() => <ChallengesScreen settings={settings} />}
      </Tab.Screen>
      <Tab.Screen
        name="Stats"
        options={{
          tabBarIcon: ({color, size}) => <TabIcon type="stats" color={color} size={size} />,
        }}>
        {() => <StatsScreen settings={settings} />}
      </Tab.Screen>
      <Tab.Screen
        name="Settings"
        options={{
          tabBarIcon: ({color, size}) => <TabIcon type="settings" color={color} size={size} />,
        }}>
        {() => (
          <SettingsScreen
            settings={settings}
            onSettingsChange={onSettingsChange}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
