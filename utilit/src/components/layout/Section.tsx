import React from 'react';
import {View, Pressable, StyleSheet} from 'react-native';
import {Text} from '@/components/ui/Text';
import {useTheme} from '@/theme';

interface Props {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  children: React.ReactNode;
}

export function Section({title, actionLabel, onAction, children}: Props) {
  const {colors, spacing} = useTheme();

  return (
    <View style={{marginBottom: spacing.xl}}>
      <View style={styles.header}>
        <Text variant="title2">{title}</Text>
        {actionLabel && onAction && (
          <Pressable onPress={onAction}>
            <Text variant="callout" color={colors.accent}>
              {actionLabel}
            </Text>
          </Pressable>
        )}
      </View>
      <View style={{marginTop: spacing.sm}}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
