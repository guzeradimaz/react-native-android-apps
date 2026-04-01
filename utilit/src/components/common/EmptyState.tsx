import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {useTheme} from '@/theme';

interface Props {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: Props) {
  const {colors, spacing} = useTheme();

  return (
    <View style={styles.container}>
      <View style={{marginBottom: spacing.base}}>{icon}</View>
      <Text variant="title3" align="center">
        {title}
      </Text>
      <Text
        variant="callout"
        color={colors.text.secondary}
        align="center"
        style={{marginTop: spacing.sm, maxWidth: 260}}>
        {description}
      </Text>
      {actionLabel && onAction && (
        <View style={{marginTop: spacing.xl}}>
          <Button title={actionLabel} onPress={onAction} fullWidth={false} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
});
