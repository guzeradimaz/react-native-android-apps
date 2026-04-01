import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RootNavigator from '../navigation/RootNavigator';
import { Colors } from './theme';

export default function App() {
  // Clear cached storage on first launch so seed data loads
  useEffect(() => {
    AsyncStorage.getItem('seed-v1').then(val => {
      if (!val) {
        AsyncStorage.multiRemove(['task-storage', 'forest-storage', 'user-storage']).then(() => {
          AsyncStorage.setItem('seed-v1', 'done');
        });
      }
    });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer
          theme={{
            dark: false,
            colors: {
              primary: Colors.primary,
              background: Colors.backgroundDark,
              card: Colors.cardDark,
              text: Colors.textPrimaryDark,
              border: Colors.border,
              notification: Colors.accent,
            },
            fonts: {
              regular: { fontFamily: 'System', fontWeight: '400' },
              medium: { fontFamily: 'System', fontWeight: '500' },
              bold: { fontFamily: 'System', fontWeight: '700' },
              heavy: { fontFamily: 'System', fontWeight: '800' },
            },
          }}
        >
          <StatusBar barStyle="dark-content" backgroundColor={Colors.backgroundDark} />
          <RootNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
