import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
// @ts-ignore — React Native Slider is built-in
import Slider from '@react-native-community/slider';

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (value: number) => void;
  textColor: string;
  accentColor: string;
}

export function SliderControl({
  label,
  value,
  min,
  max,
  step,
  onValueChange,
  textColor,
  accentColor,
}: SliderControlProps) {
  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={[styles.label, {color: textColor}]}>{label}</Text>
        <Text style={[styles.value, {color: accentColor}]}>{value.toFixed(2)}</Text>
      </View>
      <Slider
        style={styles.slider}
        minimumValue={min}
        maximumValue={max}
        step={step}
        value={value}
        onValueChange={onValueChange}
        minimumTrackTintColor={accentColor}
        maximumTrackTintColor={textColor + '40'}
        thumbTintColor={accentColor}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  value: {
    fontSize: 14,
    fontWeight: '700',
  },
  slider: {
    width: '100%',
    height: 36,
  },
});
