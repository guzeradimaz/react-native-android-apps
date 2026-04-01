import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, spacing, borderRadius } from '../../app/theme';
import { useTaskStore } from '../../stores/useTaskStore';
import { Task } from '../../stores/types';
import Header from '../../components/common/Header';
import TaskCard from '../../components/tasks/TaskCard';
import EmptyState from '../../components/common/EmptyState';
import type { RootStackParamList } from '../../navigation/types';

type Filter = 'active' | 'completed' | 'all';

export default function TaskListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const tasks = useTaskStore(s => s.tasks);
  const [filter, setFilter] = useState<Filter>('active');

  const filteredTasks = tasks.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'active') return t.status === 'active';
    return t.status === 'completed';
  });

  const handleStartFocus = useCallback((taskId: string) => {
    navigation.navigate('MainTabs', { screen: 'Focus', params: { taskId } });
  }, [navigation]);

  const handleTaskPress = useCallback((taskId: string) => {
    navigation.navigate('MainTabs', {
      screen: 'Tasks',
      params: { screen: 'TaskDetail', params: { taskId } },
    });
  }, [navigation]);

  const renderTask = useCallback(({ item }: { item: Task }) => (
    <TaskCard
      task={item}
      onPress={() => handleTaskPress(item.id)}
      onStartFocus={item.status === 'active' ? () => handleStartFocus(item.id) : undefined}
    />
  ), [handleTaskPress, handleStartFocus]);

  return (
    <View style={styles.container}>
      <Header
        title="Tasks"
        showCoins
        rightAction={{ icon: '＋', onPress: () => navigation.navigate('AddTaskModal') }}
      />

      <View style={styles.filterRow}>
        {(['active', 'completed', 'all'] as Filter[]).map(f => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.filterChip, filter === f && styles.filterChipActive]}
            activeOpacity={0.7}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {f === 'active' && ` (${tasks.filter(t => t.status === 'active').length})`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={renderTask}
        contentContainerStyle={[
          styles.list,
          filteredTasks.length === 0 && styles.emptyList,
        ]}
        ListEmptyComponent={
          <EmptyState
            icon="📝"
            title="No tasks yet"
            subtitle="Create your first task and start growing your forest!"
            actionLabel="Add Task"
            onAction={() => navigation.navigate('AddTaskModal')}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.primary + '30',
    borderColor: Colors.primary,
  },
  filterText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  filterTextActive: {
    color: Colors.primaryLight,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
  },
  emptyList: {
    flex: 1,
  },
});
