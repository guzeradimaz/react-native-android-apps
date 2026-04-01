import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, typography, spacing, radius} from '@/theme';
import type {Achievement} from '@/types';

interface Props {
  achievement: Achievement;
  unlocked: boolean;
}

export const AchievementCard: React.FC<Props> = ({achievement, unlocked}) => {
  return (
    <View style={[styles.card, !unlocked && styles.locked]}>
      <View
        style={[
          styles.iconBox,
          {backgroundColor: unlocked ? colors.primaryLight : colors.border},
        ]}>
        <Icon
          name={unlocked ? achievement.icon : 'lock-closed'}
          size={24}
          color={unlocked ? colors.primary : colors.textMuted}
        />
      </View>
      <Text
        style={[styles.name, !unlocked && styles.lockedText]}
        numberOfLines={2}>
        {unlocked ? achievement.name : '???'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    width: 90,
    gap: 6,
  },
  locked: {
    opacity: 0.5,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  lockedText: {
    color: colors.textMuted,
  },
});
