import React, {useState, useCallback, useEffect} from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import {AppNavigator} from './src/navigation/AppNavigator';
import {AppSettings} from './src/types';
import {StorageService} from './src/services/StorageService';
import {Colors} from './src/constants/theme';

function App() {
  const [settings, setSettings] = useState<AppSettings>({darkMode: true});

  useEffect(() => {
    StorageService.getSettings().then(setSettings);
  }, []);

  const handleSettingsChange = useCallback(
    async (update: Partial<AppSettings>) => {
      const updated = {...settings, ...update};
      setSettings(updated);
      await StorageService.saveSettings(updated);
    },
    [settings],
  );

  const colors = settings.darkMode ? Colors.dark : Colors.light;

  const navTheme = {
    dark: settings.darkMode,
    colors: {
      primary: colors.accent,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      notification: colors.accent,
    },
    fonts: {
      regular: {fontFamily: 'System', fontWeight: '400' as const},
      medium: {fontFamily: 'System', fontWeight: '500' as const},
      bold: {fontFamily: 'System', fontWeight: '700' as const},
      heavy: {fontFamily: 'System', fontWeight: '900' as const},
    },
  };

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={settings.darkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <NavigationContainer theme={navTheme}>
        <AppNavigator
          settings={settings}
          onSettingsChange={handleSettingsChange}
        />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
