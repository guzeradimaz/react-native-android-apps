import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, spacing, borderRadius, typography } from '../../app/theme';
import { TaskCategory } from '../../stores/types';
import { useTaskStore } from '../../stores/useTaskStore';
import CategoryPicker from './CategoryPicker';
import Button from '../common/Button';

const DURATION_PRESETS = [0.25, 15, 25, 30, 45, 60];

export default function AddTaskModal() {
  const navigation = useNavigation();
  const addTask = useTaskStore(s => s.addTask);

  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState(0.25);
  const formatDuration = (d: number) => d < 1 ? `${Math.round(d * 60)}s` : `${d}`;
  const [category, setCategory] = useState<TaskCategory>('work');
  const [priority, setPriority] = useState<1 | 2 | 3>(2);
  const [notes, setNotes] = useState('');
  const insets = useSafeAreaInsets();

  const handleSave = () => {
    if (!title.trim()) return;
    addTask(title.trim(), duration, category, priority, notes.trim() || undefined);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.flex}
    >
      <View style={[styles.container, { paddingBottom: insets.bottom + spacing.lg }]}>
        <View style={styles.handle} />

        <View style={styles.headerRow}>
          <Text style={styles.title}>New Task</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.closeBtn}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} style={styles.flex}>
          <Text style={styles.label}>Task Name</Text>
          <TextInput
            style={styles.input}
            placeholder="What do you want to focus on?"
            placeholderTextColor={Colors.textMuted}
            value={title}
            onChangeText={setTitle}
            autoFocus
          />

          <Text style={styles.label}>Duration</Text>
          <View style={styles.durationRow}>
            {DURATION_PRESETS.map(d => (
              <TouchableOpacity
                key={d}
                onPress={() => setDuration(d)}
                style={[styles.durationChip, duration === d && styles.durationChipActive]}
                activeOpacity={0.7}
              >
                <Text style={[styles.durationText, duration === d && styles.durationTextActive]}>
                  {formatDuration(d)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Category</Text>
          <CategoryPicker selected={category} onSelect={setCategory} />

          <Text style={styles.label}>Priority</Text>
          <View style={styles.priorityRow}>
            {([1, 2, 3] as const).map(p => (
              <TouchableOpacity
                key={p}
                onPress={() => setPriority(p)}
                style={[styles.priorityChip, priority === p && styles.priorityChipActive]}
                activeOpacity={0.7}
              >
                <Text style={styles.priorityIcon}>
                  {p === 1 ? '🟢' : p === 2 ? '🟡' : '🔴'}
                </Text>
                <Text style={[styles.priorityText, priority === p && styles.priorityTextActive]}>
                  {p === 1 ? 'Low' : p === 2 ? 'Medium' : 'High'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Notes (optional)</Text>
          <TextInput
            style={[styles.input, styles.notesInput]}
            placeholder="Add details..."
            placeholderTextColor={Colors.textMuted}
            value={notes}
            onChangeText={setNotes}
            multiline
            textAlignVertical="top"
          />
        </ScrollView>

        <Button
          title="Create Task"
          onPress={handleSave}
          disabled={!title.trim()}
          size="lg"
          style={styles.saveBtn}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h2,
    color: Colors.textPrimaryDark,
  },
  closeBtn: {
    fontSize: 22,
    color: Colors.textSecondary,
    padding: spacing.xs,
  },
  label: {
    ...typography.captionBold,
    color: Colors.textSecondary,
    marginBottom: spacing.sm,
    marginTop: spacing.xl,
  },
  input: {
    backgroundColor: Colors.cardDark,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    color: Colors.textPrimaryDark,
    fontSize: 16,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  notesInput: {
    height: 80,
    paddingTop: spacing.md,
  },
  durationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  durationChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  durationChipActive: {
    backgroundColor: Colors.primary + '30',
    borderColor: Colors.primary,
  },
  durationText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  durationTextActive: {
    color: Colors.primaryLight,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  priorityChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  priorityChipActive: {
    backgroundColor: Colors.cardDark,
    borderColor: Colors.primaryLight,
  },
  priorityIcon: {
    fontSize: 12,
  },
  priorityText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  priorityTextActive: {
    color: Colors.textPrimaryDark,
  },
  saveBtn: {
    marginTop: spacing.lg,
  },
});
