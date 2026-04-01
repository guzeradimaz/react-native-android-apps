import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, spacing, borderRadius, typography } from '../../app/theme';
import { useUserStore } from '../../stores/useUserStore';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';

const GOAL_OPTIONS = [30, 60, 90, 120, 180, 240];

export default function SettingsScreen() {
  const navigation = useNavigation();
  const stats = useUserStore(s => s.stats);
  const setDailyGoal = useUserStore(s => s.setDailyGoal);

  const formatGoal = (m: number) => {
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    const min = m % 60;
    return min > 0 ? `${h}h ${min}m` : `${h}h`;
  };

  return (
    <View style={styles.container}>
      <Header
        title="Settings"
        leftAction={{ icon: '←', onPress: () => navigation.goBack() }}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Daily Focus Goal</Text>
          <Text style={styles.sectionDesc}>
            Set how many minutes you want to focus each day
          </Text>
          <View style={styles.goalGrid}>
            {GOAL_OPTIONS.map(g => (
              <TouchableOpacity
                key={g}
                onPress={() => setDailyGoal(g)}
                style={[
                  styles.goalChip,
                  stats.dailyGoalMinutes === g && styles.goalChipActive,
                ]}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.goalText,
                  stats.dailyGoalMinutes === g && styles.goalTextActive,
                ]}>
                  {formatGoal(g)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>About Focus Forest</Text>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Total Trees</Text>
            <Text style={styles.aboutValue}>{stats.totalTreesPlanted}</Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Focus Hours</Text>
            <Text style={styles.aboutValue}>{Math.round(stats.totalFocusMinutes / 60)}h</Text>
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 120,
  },
  card: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  sectionTitle: {
    ...typography.bodyBold,
    color: Colors.textPrimaryDark,
    marginBottom: spacing.xs,
  },
  sectionDesc: {
    ...typography.caption,
    color: Colors.textSecondary,
    marginBottom: spacing.lg,
  },
  goalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  goalChip: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  goalChipActive: {
    backgroundColor: Colors.primary + '30',
    borderColor: Colors.primary,
  },
  goalText: {
    color: Colors.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
  goalTextActive: {
    color: Colors.primaryLight,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  aboutLabel: {
    ...typography.body,
    color: Colors.textSecondary,
  },
  aboutValue: {
    ...typography.bodyBold,
    color: Colors.textPrimaryDark,
  },
});
