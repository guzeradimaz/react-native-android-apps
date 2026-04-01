import React from 'react';
import {View, Text, ScrollView, StyleSheet, Platform} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useAppState} from '../hooks/useAppState';
import {achievementsList} from '../data/achievements';
import {colors, spacing} from '../theme';

function StatItem({label, value, icon, dark}: {label: string; value: string | number; icon: string; dark: boolean}) {
  return (
    <View style={[statStyles.item, {backgroundColor: dark ? 'rgba(255,255,255,0.04)' : 'rgba(15,36,64,0.03)'}]}>
      <View style={[statStyles.iconWrap, {backgroundColor: dark ? 'rgba(239,68,68,0.1)' : 'rgba(239,68,68,0.08)'}]}>
        <Icon name={icon} size={18} color="#EF4444" />
      </View>
      <Text style={[statStyles.value, {color: dark ? '#FFFFFF' : '#0F172A'}]}>{value}</Text>
      <Text style={statStyles.label}>{label}</Text>
    </View>
  );
}

export default function HangarScreen() {
  const {state} = useAppState();
  const dark = state.settings.darkMode;
  const insets = useSafeAreaInsets();
  const {stats, achievements} = state;

  const unlockedCount = Object.values(achievements).filter(Boolean).length;
  const bg = dark ? '#0F172A' : '#F1F5F9';
  const cardBg = dark ? 'rgba(30,41,59,0.7)' : '#FFFFFF';

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: bg}]}
      contentContainerStyle={[styles.content, {paddingTop: insets.top + 20, paddingBottom: insets.bottom + 100}]}>
      <Text style={[styles.title, {color: dark ? '#FFFFFF' : '#0F172A'}]}>Stats</Text>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <StatItem label="Games" value={stats.gamesPlayed} icon="gamepad-variant" dark={dark} />
        <StatItem label="Best Score" value={stats.bestScore} icon="trophy" dark={dark} />
        <StatItem label="Total Pts" value={stats.totalDistance} icon="star" dark={dark} />
        <StatItem label="Obstacles" value={stats.totalObstaclesPassed} icon="shield-check" dark={dark} />
        <StatItem label="Quizzes" value={stats.quizGamesPlayed} icon="help-circle" dark={dark} />
        <StatItem label="Quiz Best" value={`${stats.quizBestScore}/10`} icon="school" dark={dark} />
      </View>

      {/* Achievements */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, {color: dark ? '#FFFFFF' : '#0F172A'}]}>
          Achievements
        </Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{unlockedCount}/{achievementsList.length}</Text>
        </View>
      </View>

      <View style={styles.achieveGrid}>
        {achievementsList.map(a => {
          const unlocked = achievements[a.id];
          return (
            <View
              key={a.id}
              style={[
                styles.achieveCard,
                {backgroundColor: unlocked ? 'rgba(239,68,68,0.08)' : cardBg},
                unlocked && styles.achieveCardUnlocked,
              ]}>
              <View style={[
                styles.achieveIcon,
                {backgroundColor: unlocked ? 'rgba(239,68,68,0.15)' : dark ? 'rgba(255,255,255,0.05)' : '#F1F5F9'},
              ]}>
                <Icon name={a.icon} size={22} color={unlocked ? '#EF4444' : '#94A3B8'} />
              </View>
              <Text style={[styles.achieveTitle, {color: unlocked ? (dark ? '#FFFFFF' : '#0F172A') : '#94A3B8'}]}>
                {a.title}
              </Text>
              <Text style={[styles.achieveDesc, {color: unlocked ? '#64748B' : '#94A3B8'}]}>
                {a.description}
              </Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const statStyles = StyleSheet.create({
  item: {
    width: '31%',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 2,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
    color: '#94A3B8',
    textAlign: 'center',
  },
});

const styles = StyleSheet.create({
  container: {flex: 1},
  content: {padding: 20},
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  countBadge: {
    backgroundColor: 'rgba(239,68,68,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  countText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#EF4444',
  },
  achieveGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achieveCard: {
    width: '48%',
    borderRadius: 18,
    padding: 16,
    marginBottom: 10,
    alignItems: 'center',
    ...Platform.select({
      ios: {shadowColor: '#000', shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.06, shadowRadius: 4},
      android: {elevation: 2},
    }),
  },
  achieveCardUnlocked: {
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.15)',
  },
  achieveIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  achieveTitle: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 2,
  },
  achieveDesc: {
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 15,
  },
});
