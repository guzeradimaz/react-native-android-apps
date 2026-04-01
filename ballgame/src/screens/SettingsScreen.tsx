import React, {useCallback} from 'react';
import {View, Text, StyleSheet, Switch, TouchableOpacity, Alert} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Colors, Spacing, FontSize} from '../constants/theme';
import {AppSettings} from '../types';
import {StorageService} from '../services/StorageService';

interface SettingsScreenProps {
  settings: AppSettings;
  onSettingsChange: (update: Partial<AppSettings>) => void;
}

export function SettingsScreen({settings, onSettingsChange}: SettingsScreenProps) {
  const insets = useSafeAreaInsets();
  const colors = settings.darkMode ? Colors.dark : Colors.light;

  const handleResetProgress = useCallback(() => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all progress? This cannot be undone.',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await StorageService.resetAll();
            Alert.alert('Done', 'All progress has been reset.');
          },
        },
      ],
    );
  }, []);

  return (
    <View style={[styles.container, {backgroundColor: colors.background, paddingTop: insets.top}]}>
      <View style={[styles.header, {backgroundColor: colors.surface, borderBottomColor: colors.border}]}>
        <Text style={[styles.title, {color: colors.text}]}>Settings</Text>
      </View>

      <View style={styles.content}>
        {/* Theme Toggle */}
        <View style={[styles.settingRow, {backgroundColor: colors.surface, borderColor: colors.border}]}>
          <View>
            <Text style={[styles.settingLabel, {color: colors.text}]}>Dark Mode</Text>
            <Text style={[styles.settingDescription, {color: colors.textSecondary}]}>
              Switch between dark and light theme
            </Text>
          </View>
          <Switch
            value={settings.darkMode}
            onValueChange={(value) => onSettingsChange({darkMode: value})}
            trackColor={{false: colors.border, true: colors.accent + '80'}}
            thumbColor={settings.darkMode ? colors.accent : '#f4f4f4'}
          />
        </View>

        {/* Reset Progress */}
        <TouchableOpacity
          style={[styles.settingRow, {backgroundColor: colors.surface, borderColor: colors.border}]}
          onPress={handleResetProgress}>
          <View>
            <Text style={[styles.settingLabel, {color: '#e94560'}]}>Reset Progress</Text>
            <Text style={[styles.settingDescription, {color: colors.textSecondary}]}>
              Clear all scores, stats, and challenge progress
            </Text>
          </View>
        </TouchableOpacity>

        {/* About */}
        <View style={[styles.aboutCard, {backgroundColor: colors.surface, borderColor: colors.border}]}>
          <Text style={[styles.appName, {color: colors.text}]}>BounceForge</Text>
          <Text style={[styles.version, {color: colors.textSecondary}]}>Version 1.0.0</Text>
          <View style={styles.divider} />
          <Text style={[styles.aboutText, {color: colors.textSecondary}]}>
            A ball physics game built with React Native.{'\n'}
            Tap to launch balls, hit targets, and explore physics!
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  title: {fontSize: FontSize.xl, fontWeight: '700'},
  content: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 12,
    padding: Spacing.md,
    borderWidth: 1,
  },
  settingLabel: {fontSize: FontSize.md, fontWeight: '600'},
  settingDescription: {fontSize: FontSize.sm, marginTop: 2},
  aboutCard: {
    borderRadius: 12,
    padding: Spacing.lg,
    borderWidth: 1,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  appName: {fontSize: FontSize.xl, fontWeight: '700'},
  version: {fontSize: FontSize.sm, marginTop: 4},
  divider: {
    height: 1,
    backgroundColor: '#2a2a4e40',
    width: '100%',
    marginVertical: Spacing.md,
  },
  aboutText: {
    fontSize: FontSize.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
});
