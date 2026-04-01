import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {
  House,
  FolderSimple,
  Scan,
  ArrowsClockwise,
  Waveform,
} from 'phosphor-react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {HomeStack} from './stacks/HomeStack';
import {FilesStack} from './stacks/FilesStack';
import {ScannerStack} from './stacks/ScannerStack';
import {ConverterStack} from './stacks/ConverterStack';
import {PlayerStack} from './stacks/PlayerStack';
import {useTheme} from '@/theme';
import type {MainTabParamList} from '@/types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

function HomeIcon({color, focused}: {color: string; focused: boolean}) {
  return <House size={22} color={color} weight={focused ? 'fill' : 'regular'} />;
}

function FilesIcon({color, focused}: {color: string; focused: boolean}) {
  return <FolderSimple size={22} color={color} weight={focused ? 'fill' : 'regular'} />;
}

function ScanIcon({color, focused}: {color: string; focused: boolean}) {
  return <Scan size={22} color={color} weight={focused ? 'fill' : 'regular'} />;
}

function ConvertIcon({color, focused}: {color: string; focused: boolean}) {
  return <ArrowsClockwise size={22} color={color} weight={focused ? 'fill' : 'regular'} />;
}

function PlayerIcon({color, focused}: {color: string; focused: boolean}) {
  return <Waveform size={22} color={color} weight={focused ? 'fill' : 'regular'} />;
}

export function MainTabNavigator() {
  const {colors, isDark} = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.text.tertiary,
        tabBarStyle: {
          backgroundColor: isDark
            ? colors.background.secondary
            : colors.surface.primary,
          borderTopColor: colors.border.default,
          borderTopWidth: 0.5,
          height: 56 + insets.bottom,
          paddingBottom: insets.bottom,
          paddingTop: 6,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 2,
        },
      }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: HomeIcon,
        }}
      />
      <Tab.Screen
        name="FilesTab"
        component={FilesStack}
        options={{
          tabBarLabel: 'Files',
          tabBarIcon: FilesIcon,
        }}
      />
      <Tab.Screen
        name="ScannerTab"
        component={ScannerStack}
        options={{
          tabBarLabel: 'Scan',
          tabBarIcon: ScanIcon,
        }}
      />
      <Tab.Screen
        name="ConverterTab"
        component={ConverterStack}
        options={{
          tabBarLabel: 'Convert',
          tabBarIcon: ConvertIcon,
        }}
      />
      <Tab.Screen
        name="PlayerTab"
        component={PlayerStack}
        options={{
          tabBarLabel: 'Player',
          tabBarIcon: PlayerIcon,
        }}
      />
    </Tab.Navigator>
  );
}
