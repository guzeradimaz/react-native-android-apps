import React from 'react';
import {Text, TextStyle, StyleSheet} from 'react-native';
import {colors, typography} from '@/theme';

interface Props {
  expression: string;
  style?: TextStyle;
  size?: 'small' | 'medium' | 'large';
}

export const FormulaText: React.FC<Props> = ({
  expression,
  style,
  size = 'medium',
}) => {
  const fontSize = size === 'large' ? 28 : size === 'medium' ? 20 : 16;
  const supSize = fontSize * 0.65;

  const parts = expression.split(/(\^[{]?[^{}]+[}]?|_[{]?[^{}]+[}]?)/);

  return (
    <Text style={[styles.base, {fontSize}, style]}>
      {parts.map((part, i) => {
        if (part.startsWith('^')) {
          const content = part.slice(1).replace(/[{}]/g, '');
          return (
            <Text
              key={i}
              style={{fontSize: supSize, lineHeight: fontSize * 1.2}}>
              {content}
            </Text>
          );
        }
        if (part.startsWith('_')) {
          const content = part.slice(1).replace(/[{}]/g, '');
          return (
            <Text
              key={i}
              style={{fontSize: supSize, lineHeight: fontSize * 1.8}}>
              {content}
            </Text>
          );
        }
        return <Text key={i}>{part}</Text>;
      })}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    ...typography.h3,
    color: colors.textPrimary,
    fontWeight: '600',
    fontStyle: 'italic',
  },
});
