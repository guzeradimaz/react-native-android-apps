import React from 'react';
import {View, StyleSheet, TouchableOpacity, Platform} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useAppState} from '../hooks/useAppState';
import {colors} from '../theme';

import GameScreen from '../screens/GameScreen';
import AtlasScreen from '../screens/AtlasScreen';
import AtlasDetailScreen from '../screens/AtlasDetailScreen';
import QuizScreen from '../screens/QuizScreen';
import HangarScreen from '../screens/HangarScreen';
import SettingsScreen from '../screens/SettingsScreen';

export type AtlasStackParamList = {
  AtlasList: undefined;
  AtlasDetail: {aircraftId: string};
};

const Tab = createBottomTabNavigator();
const AtlasStack = createNativeStackNavigator<AtlasStackParamList>();

function AtlasStackNavigator() {
  const {state} = useAppState();
  const dark = state.settings.darkMode;

  return (
    <AtlasStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: dark ? colors.dark.card : colors.white,
        },
        headerTintColor: dark ? colors.dark.text : colors.light.text,
      }}>
      <AtlasStack.Screen
        name="AtlasList"
        component={AtlasScreen}
        options={{title: 'Aircraft Atlas'}}
      />
      <AtlasStack.Screen
        name="AtlasDetail"
        component={AtlasDetailScreen}
        options={{title: 'Details'}}
      />
    </AtlasStack.Navigator>
  );
}

const tabConfig: Record<string, string> = {
  Game: 'gamepad-variant',
  Atlas: 'airplane',
  Quiz: 'help-circle',
  Hangar: 'trophy',
  Settings: 'cog',
};

function FloatingTabBar({state, descriptors, navigation}: any) {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 8);

  return (
    <View style={[tabBarStyles.wrapper, {paddingBottom: bottomPad}]}>
      <View style={tabBarStyles.container}>
        {state.routes.map((route: any, index: number) => {
          const {options} = descriptors[route.key];
          const isFocused = state.index === index;
          const iconName = tabConfig[route.name] || 'circle';

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.7}
              style={tabBarStyles.tab}>
              <View style={[
                tabBarStyles.iconWrap,
                isFocused && tabBarStyles.iconWrapActive,
              ]}>
                <Icon
                  name={iconName}
                  size={22}
                  color={isFocused ? '#FFFFFF' : '#64748B'}
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const tabBarStyles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(10,22,40,0.92)',
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.1)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 8},
        shadowOpacity: 0.35,
        shadowRadius: 16,
      },
      android: {
        elevation: 16,
      },
    }),
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: '#2A1519',
  },
});

export default function AppNavigator() {
  const {state} = useAppState();
  const dark = state.settings.darkMode;

  return (
    <NavigationContainer
      theme={{
        dark,
        colors: {
          primary: colors.accent,
          background: dark ? colors.dark.background : colors.light.background,
          card: dark ? colors.dark.card : colors.white,
          text: dark ? colors.dark.text : colors.light.text,
          border: dark ? colors.dark.border : colors.light.border,
          notification: colors.danger,
        },
        fonts: {
          regular: {fontFamily: 'System', fontWeight: '400'},
          medium: {fontFamily: 'System', fontWeight: '500'},
          bold: {fontFamily: 'System', fontWeight: '700'},
          heavy: {fontFamily: 'System', fontWeight: '800'},
        },
      }}>
      <Tab.Navigator
        tabBar={props => <FloatingTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}>
        <Tab.Screen name="Game" component={GameScreen} />
        <Tab.Screen name="Atlas" component={AtlasStackNavigator} />
        <Tab.Screen name="Quiz" component={QuizScreen} />
        <Tab.Screen name="Hangar" component={HangarScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
