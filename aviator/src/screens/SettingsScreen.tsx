import React, {useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useAppState} from '../hooks/useAppState';
import {colors, spacing} from '../theme';

function SettingRow({
  icon,
  label,
  right,
  dark,
  last,
}: {
  icon: string;
  label: string;
  right: React.ReactNode;
  dark: boolean;
  last?: boolean;
}) {
  return (
    <View style={[styles.row, !last && {borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: dark ? 'rgba(255,255,255,0.06)' : colors.gray200}]}>
      <View style={[styles.iconCircle, {backgroundColor: dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,36,64,0.06)'}]}>
        <Icon name={icon} size={18} color={dark ? '#94A3B8' : colors.primaryLight} />
      </View>
      <Text style={[styles.rowLabel, {color: dark ? '#E2E8F0' : '#1E293B'}]}>
        {label}
      </Text>
      {right}
    </View>
  );
}

export default function SettingsScreen() {
  const {state, dispatch} = useAppState();
  const dark = state.settings.darkMode;
  const insets = useSafeAreaInsets();

  const resetStats = useCallback(() => {
    Alert.alert(
      'Reset Statistics',
      'All game data and achievements will be deleted. Continue?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => dispatch({type: 'RESET_STATS'}),
        },
      ],
    );
  }, [dispatch]);

  const bg = dark ? '#0F172A' : '#F1F5F9';
  const cardBg = dark ? 'rgba(30,41,59,0.7)' : '#FFFFFF';

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: bg}]}
      contentContainerStyle={[styles.content, {paddingTop: insets.top + 20, paddingBottom: insets.bottom + 100}]}>
      <Text style={[styles.title, {color: dark ? '#FFFFFF' : '#0F172A'}]}>Settings</Text>

      <View style={[styles.card, {backgroundColor: cardBg}]}>
        <SettingRow
          icon="theme-light-dark"
          label="Dark Theme"
          dark={dark}
          right={
            <Switch
              value={state.settings.darkMode}
              onValueChange={() => dispatch({type: 'TOGGLE_DARK_MODE'})}
              trackColor={{false: '#CBD5E1', true: '#EF4444'}}
              thumbColor="#FFFFFF"
            />
          }
        />
        <SettingRow
          icon="delete-outline"
          label="Reset Statistics"
          dark={dark}
          last
          right={
            <TouchableOpacity onPress={resetStats} style={styles.resetBtn}>
              <Text style={styles.resetBtnText}>Reset</Text>
            </TouchableOpacity>
          }
        />
      </View>

      <View style={[styles.card, styles.aboutCard, {backgroundColor: cardBg}]}>
        <View style={styles.aboutIcon}>
          <Icon name="airplane" size={28} color="#EF4444" />
        </View>
        <Text style={[styles.aboutTitle, {color: dark ? '#FFFFFF' : '#0F172A'}]}>
          Aviator
        </Text>
        <Text style={styles.aboutVersion}>v1.0.0</Text>
        <Text style={[styles.aboutDesc, {color: dark ? '#94A3B8' : '#64748B'}]}>
          Aviation app with a game, encyclopedia, and quiz.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  content: {padding: 20},
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 24,
  },
  card: {
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
    ...Platform.select({
      ios: {shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.08, shadowRadius: 8},
      android: {elevation: 3},
    }),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  resetBtn: {
    backgroundColor: 'rgba(239,68,68,0.1)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 10,
  },
  resetBtnText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '600',
  },
  aboutCard: {
    alignItems: 'center',
    padding: 28,
  },
  aboutIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(239,68,68,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  aboutTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 2,
  },
  aboutVersion: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 10,
  },
  aboutDesc: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
