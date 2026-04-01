import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';

export function SettingsScreen() {
  return (
    <Screen scroll padding>
      <View style={styles.header}>
        <Text variant="title1">Settings</Text>
      </View>
      <Text variant="body" color="#9E9E9E">
        Settings will appear here.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingVertical: 12,
  },
});
