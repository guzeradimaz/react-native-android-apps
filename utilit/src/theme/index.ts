import React, {createContext, useContext} from 'react';
import {useColorScheme} from 'react-native';
import {lightColors, darkColors, ThemeColors} from './colors';
import {typography} from './typography';
import {spacing, radius} from './spacing';
import {shadows} from './shadows';

export interface Theme {
  colors: ThemeColors;
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  shadows: typeof shadows;
  isDark: boolean;
}

const lightTheme: Theme = {
  colors: lightColors,
  typography,
  spacing,
  radius,
  shadows,
  isDark: false,
};

const darkTheme: Theme = {
  colors: darkColors,
  typography,
  spacing,
  radius,
  shadows,
  isDark: true,
};

const ThemeContext = createContext<Theme>(lightTheme);

export function ThemeProvider({children}: {children: React.ReactNode}) {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  return React.createElement(
    ThemeContext.Provider,
    {value: theme},
    children,
  );
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}

export {lightColors, darkColors, fileTypeColors} from './colors';
export {typography} from './typography';
export {spacing, radius} from './spacing';
export {shadows} from './shadows';
export type {ThemeColors} from './colors';
export type {TypographyVariant} from './typography';
