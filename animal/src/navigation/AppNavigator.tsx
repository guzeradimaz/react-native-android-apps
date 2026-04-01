import React from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {CustomTabBar} from '@/components/layout/CustomTabBar';
import {HomeScreen} from '@/screens/home/HomeScreen';
import {CatalogScreen} from '@/screens/catalog/CatalogScreen';
import {AnimalDetailScreen} from '@/screens/catalog/AnimalDetailScreen';
import {ArenaHomeScreen} from '@/screens/arena/ArenaHomeScreen';
import {ArenaBattleScreen} from '@/screens/arena/ArenaBattleScreen';
import {ArenaLeaderboardScreen} from '@/screens/arena/ArenaLeaderboardScreen';
import {QuizScreen} from '@/screens/quiz/QuizScreen';
import {QuizPlayScreen} from '@/screens/quiz/QuizPlayScreen';
import {FavoritesScreen} from '@/screens/favorites/FavoritesScreen';
import {colors} from '@/theme';

const Tab = createBottomTabNavigator();

const CatalogStack = createNativeStackNavigator();
const ArenaStack = createNativeStackNavigator();
const QuizStack = createNativeStackNavigator();
const FavoritesStack = createNativeStackNavigator();

const darkTheme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.backgroundLight,
    text: colors.textPrimary,
    border: colors.glassBorder,
    notification: colors.danger,
  },
};

const screenOptions = {
  headerShown: false,
  contentStyle: {backgroundColor: colors.background},
};

function CatalogStackNavigator() {
  return (
    <CatalogStack.Navigator screenOptions={screenOptions}>
      <CatalogStack.Screen name="CatalogList" component={CatalogScreen} />
      <CatalogStack.Screen name="AnimalDetail" component={AnimalDetailScreen} />
    </CatalogStack.Navigator>
  );
}

function ArenaStackNavigator() {
  return (
    <ArenaStack.Navigator screenOptions={screenOptions}>
      <ArenaStack.Screen name="ArenaHome" component={ArenaHomeScreen} />
      <ArenaStack.Screen name="ArenaBattle" component={ArenaBattleScreen} />
      <ArenaStack.Screen name="ArenaLeaderboard" component={ArenaLeaderboardScreen} />
    </ArenaStack.Navigator>
  );
}

function QuizStackNavigator() {
  return (
    <QuizStack.Navigator screenOptions={screenOptions}>
      <QuizStack.Screen name="QuizHome" component={QuizScreen} />
      <QuizStack.Screen name="QuizPlay" component={QuizPlayScreen} />
    </QuizStack.Navigator>
  );
}

function FavoritesStackNavigator() {
  return (
    <FavoritesStack.Navigator screenOptions={screenOptions}>
      <FavoritesStack.Screen name="FavoritesList" component={FavoritesScreen} />
      <FavoritesStack.Screen name="FavAnimalDetail" component={AnimalDetailScreen} />
    </FavoritesStack.Navigator>
  );
}

export function AppNavigator() {
  return (
    <NavigationContainer theme={darkTheme}>
      <Tab.Navigator
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Catalog" component={CatalogStackNavigator} />
        <Tab.Screen name="Arena" component={ArenaStackNavigator} />
        <Tab.Screen name="Quiz" component={QuizStackNavigator} />
        <Tab.Screen name="Favorites" component={FavoritesStackNavigator} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
