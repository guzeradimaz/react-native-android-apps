import React from 'react';
import {View, StyleSheet} from 'react-native';

interface TabIconProps {
  type: 'play' | 'sandbox' | 'challenges' | 'stats' | 'settings';
  color: string;
  size: number;
}

export function TabIcon({type, color, size}: TabIconProps) {
  const s = size * 0.6;

  switch (type) {
    case 'play':
      return (
        <View
          style={[
            styles.circle,
            {width: s, height: s, borderRadius: s / 2, backgroundColor: color},
          ]}
        />
      );
    case 'sandbox':
      return (
        <View style={{width: s, height: s, justifyContent: 'center', alignItems: 'center'}}>
          <View style={[styles.circle, {width: s * 0.4, height: s * 0.4, borderRadius: s * 0.2, backgroundColor: color, position: 'absolute', top: 0, left: 0}]} />
          <View style={[styles.circle, {width: s * 0.35, height: s * 0.35, borderRadius: s * 0.175, backgroundColor: color, position: 'absolute', top: 0, right: 0}]} />
          <View style={[styles.circle, {width: s * 0.45, height: s * 0.45, borderRadius: s * 0.225, backgroundColor: color, position: 'absolute', bottom: 0, left: s * 0.2}]} />
        </View>
      );
    case 'challenges':
      return (
        <View style={{width: s, height: s, justifyContent: 'center', alignItems: 'center'}}>
          <View style={{width: 0, height: 0, borderLeftWidth: s / 2, borderRightWidth: s / 2, borderBottomWidth: s * 0.85, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: color}} />
        </View>
      );
    case 'stats':
      return (
        <View style={{width: s, height: s, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between'}}>
          <View style={{width: s * 0.2, height: s * 0.4, backgroundColor: color, borderRadius: 2}} />
          <View style={{width: s * 0.2, height: s * 0.7, backgroundColor: color, borderRadius: 2}} />
          <View style={{width: s * 0.2, height: s * 0.55, backgroundColor: color, borderRadius: 2}} />
          <View style={{width: s * 0.2, height: s, backgroundColor: color, borderRadius: 2}} />
        </View>
      );
    case 'settings':
      return (
        <View style={{width: s, height: s, justifyContent: 'center', alignItems: 'center'}}>
          <View style={[styles.circle, {width: s * 0.6, height: s * 0.6, borderRadius: s * 0.3, borderWidth: 2.5, borderColor: color, backgroundColor: 'transparent'}]} />
          <View style={{position: 'absolute', width: s * 0.15, height: s * 0.15, backgroundColor: color, borderRadius: s * 0.075, top: 0, alignSelf: 'center'}} />
          <View style={{position: 'absolute', width: s * 0.15, height: s * 0.15, backgroundColor: color, borderRadius: s * 0.075, bottom: 0, alignSelf: 'center'}} />
          <View style={{position: 'absolute', width: s * 0.15, height: s * 0.15, backgroundColor: color, borderRadius: s * 0.075, left: 0}} />
          <View style={{position: 'absolute', width: s * 0.15, height: s * 0.15, backgroundColor: color, borderRadius: s * 0.075, right: 0}} />
        </View>
      );
  }
}

const styles = StyleSheet.create({
  circle: {},
});
