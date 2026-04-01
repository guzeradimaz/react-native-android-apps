import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Svg, { Rect, Text as SvgText, G, Circle } from 'react-native-svg';
import { Colors, spacing, borderRadius, typography } from '../../app/theme';
import { useUserStore } from '../../stores/useUserStore';
import { useTaskStore } from '../../stores/useTaskStore';
import { useForestStore } from '../../stores/useForestStore';
import { formatMinutesToDisplay } from '../../utils/formatTime';
import { CATEGORY_COLORS, CATEGORY_LABELS, TaskCategory } from '../../stores/types';
import { xpProgressInLevel } from '../../utils/levels';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import BlurCard from '../../components/common/BlurCard';
import { format, subDays, startOfWeek, eachDayOfInterval } from 'date-fns';

const SCREEN_WIDTH = Dimensions.get('window').width;
type Period = 'week' | 'month' | 'all';

export default function StatsScreen() {
  const stats = useUserStore(s => s.stats);
  const dailyLogs = useUserStore(s => s.dailyLogs);
  const sessions = useTaskStore(s => s.sessions);
  const trees = useForestStore(s => s.trees);
  const [period, setPeriod] = useState<Period>('week');

  // Weekly bar chart data
  const weekDays = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }).map((_, i) => {
      const date = subDays(today, 6 - i);
      const dateStr = format(date, 'yyyy-MM-dd');
      const log = dailyLogs.find(l => l.date === dateStr);
      return {
        label: format(date, 'EEE'),
        minutes: log?.focusMinutes ?? 0,
        dateStr,
      };
    });
  }, [dailyLogs]);

  const maxMinutes = Math.max(1, ...weekDays.map(d => d.minutes));
  const chartWidth = SCREEN_WIDTH - spacing.lg * 4;
  const barWidth = chartWidth / 7 - 8;
  const chartHeight = 120;

  // Category breakdown
  const categoryMinutes = useMemo(() => {
    const map: Partial<Record<TaskCategory, number>> = {};
    for (const s of sessions.filter(s => s.status === 'completed')) {
      const task = useTaskStore.getState().tasks.find(t => t.id === s.taskId);
      if (task) {
        map[task.category] = (map[task.category] ?? 0) + s.actualMinutes;
      }
    }
    return Object.entries(map)
      .map(([cat, mins]) => ({ category: cat as TaskCategory, minutes: mins as number }))
      .sort((a, b) => b.minutes - a.minutes);
  }, [sessions]);

  const totalCategoryMinutes = categoryMinutes.reduce((sum, c) => sum + c.minutes, 0) || 1;

  // Heatmap (last 28 days)
  const heatmapDays = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 28 }).map((_, i) => {
      const date = subDays(today, 27 - i);
      const dateStr = format(date, 'yyyy-MM-dd');
      const log = dailyLogs.find(l => l.date === dateStr);
      return {
        date: dateStr,
        minutes: log?.focusMinutes ?? 0,
        label: format(date, 'd'),
      };
    });
  }, [dailyLogs]);

  const heatmapMax = Math.max(1, ...heatmapDays.map(d => d.minutes));

  const xpProgress = xpProgressInLevel(stats.xp);

  const avgSession = stats.totalSessions > 0
    ? stats.totalFocusMinutes / stats.totalSessions
    : 0;

  return (
    <View style={styles.container}>
      <Header title="Stats" showCoins showStreak />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Period selector */}
        <View style={styles.periodRow}>
          {(['week', 'month', 'all'] as Period[]).map(p => (
            <TouchableOpacity
              key={p}
              onPress={() => setPeriod(p)}
              style={[styles.periodChip, period === p && styles.periodChipActive]}
            >
              <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
                {p === 'all' ? 'All Time' : p.charAt(0).toUpperCase() + p.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Stat cards */}
        <View style={styles.statGrid}>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{formatMinutesToDisplay(stats.totalFocusMinutes)}</Text>
            <Text style={styles.statLabel}>Total Focus</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{stats.totalSessions}</Text>
            <Text style={styles.statLabel}>Sessions</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{formatMinutesToDisplay(avgSession)}</Text>
            <Text style={styles.statLabel}>Avg Session</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{stats.longestStreak}d</Text>
            <Text style={styles.statLabel}>Best Streak</Text>
          </Card>
        </View>

        {/* Level progress */}
        <Card style={styles.levelCard}>
          <View style={styles.levelRow}>
            <Text style={styles.levelLabel}>Level {stats.level}</Text>
            <Text style={styles.xpText}>{Math.round(xpProgress.current)} / {xpProgress.needed} XP</Text>
          </View>
          <View style={styles.xpTrack}>
            <View style={[styles.xpFill, { width: `${xpProgress.percentage}%` }]} />
          </View>
        </Card>

        {/* Weekly chart */}
        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>This Week</Text>
          <Svg width={chartWidth} height={chartHeight + 25}>
            {weekDays.map((day, i) => {
              const barH = (day.minutes / maxMinutes) * chartHeight;
              const x = i * (chartWidth / 7) + 4;
              return (
                <G key={day.dateStr}>
                  <Rect
                    x={x}
                    y={chartHeight - barH}
                    width={barWidth}
                    height={Math.max(2, barH)}
                    rx={4}
                    fill={day.minutes > 0 ? Colors.primaryLight : Colors.border}
                  />
                  <SvgText
                    x={x + barWidth / 2}
                    y={chartHeight + 16}
                    textAnchor="middle"
                    fontSize="10"
                    fill={Colors.textSecondary}
                  >
                    {day.label}
                  </SvgText>
                </G>
              );
            })}
          </Svg>
        </Card>

        {/* Heatmap */}
        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Last 28 Days</Text>
          <View style={styles.heatmapGrid}>
            {heatmapDays.map(day => {
              const intensity = day.minutes / heatmapMax;
              const color = day.minutes === 0
                ? Colors.border
                : `rgba(82, 183, 136, ${0.2 + intensity * 0.8})`;
              return (
                <View key={day.date} style={[styles.heatmapCell, { backgroundColor: color }]}>
                  <Text style={styles.heatmapLabel}>{day.label}</Text>
                </View>
              );
            })}
          </View>
        </Card>

        {/* Category breakdown */}
        {categoryMinutes.length > 0 && (
          <Card style={styles.chartCard}>
            <Text style={styles.chartTitle}>By Category</Text>
            {categoryMinutes.map(c => (
              <View key={c.category} style={styles.categoryRow}>
                <View style={[styles.categoryDot, { backgroundColor: CATEGORY_COLORS[c.category] }]} />
                <Text style={styles.categoryName}>{CATEGORY_LABELS[c.category]}</Text>
                <View style={styles.categoryBarTrack}>
                  <View
                    style={[
                      styles.categoryBarFill,
                      {
                        width: `${(c.minutes / totalCategoryMinutes) * 100}%`,
                        backgroundColor: CATEGORY_COLORS[c.category],
                      },
                    ]}
                  />
                </View>
                <Text style={styles.categoryTime}>{formatMinutesToDisplay(c.minutes)}</Text>
              </View>
            ))}
          </Card>
        )}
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
  periodRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  periodChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  periodChipActive: {
    backgroundColor: Colors.primary + '30',
    borderColor: Colors.primary,
  },
  periodText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  periodTextActive: {
    color: Colors.primaryLight,
  },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statCard: {
    width: (SCREEN_WIDTH - spacing.lg * 2 - spacing.sm) / 2 - 1,
    alignItems: 'center',
    padding: spacing.lg,
  },
  statValue: {
    ...typography.h3,
    color: Colors.textPrimaryDark,
    marginBottom: 2,
  },
  statLabel: {
    ...typography.small,
    color: Colors.textSecondary,
  },
  levelCard: {
    marginBottom: spacing.lg,
    padding: spacing.md,
  },
  levelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  levelLabel: {
    ...typography.bodyBold,
    color: Colors.xpPurple,
  },
  xpText: {
    ...typography.caption,
    color: Colors.textSecondary,
  },
  xpTrack: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    backgroundColor: Colors.xpPurple,
    borderRadius: 4,
  },
  chartCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  chartTitle: {
    ...typography.captionBold,
    color: Colors.textSecondary,
    marginBottom: spacing.md,
  },
  heatmapGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 3,
  },
  heatmapCell: {
    width: (SCREEN_WIDTH - spacing.lg * 4 - 3 * 6) / 7,
    aspectRatio: 1,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heatmapLabel: {
    fontSize: 9,
    color: Colors.textSecondary,
    opacity: 0.7,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  categoryDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  categoryName: {
    ...typography.caption,
    color: Colors.textPrimaryDark,
    width: 60,
  },
  categoryBarTrack: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  categoryBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  categoryTime: {
    ...typography.small,
    color: Colors.textSecondary,
    width: 45,
    textAlign: 'right',
  },
});
