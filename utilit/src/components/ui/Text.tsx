import React from 'react';
import {Text as RNText, TextProps, TextStyle} from 'react-native';
import {useTheme, TypographyVariant} from '@/theme';

interface Props extends TextProps {
  variant?: TypographyVariant;
  color?: string;
  align?: TextStyle['textAlign'];
}

export function Text({
  variant = 'body',
  color,
  align,
  style,
  children,
  ...rest
}: Props) {
  const {colors, typography} = useTheme();

  return (
    <RNText
      style={[
        typography[variant],
        {color: color ?? colors.text.primary},
        align ? {textAlign: align} : undefined,
        style,
      ]}
      {...rest}>
      {children}
    </RNText>
  );
}
