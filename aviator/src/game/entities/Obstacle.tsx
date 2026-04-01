import React from 'react';
import {View, StyleSheet} from 'react-native';

interface ObstacleProps {
  position: {x: number; y: number};
  width: number;
  height: number;
  variant: 'cloud' | 'mountain' | 'building' | 'plane';
}

const Obstacle: React.FC<ObstacleProps> = ({position, width: w, height: h, variant}) => {
  return (
    <View
      style={[
        styles.container,
        {
          left: position.x - w / 2,
          top: position.y - h / 2,
          width: w,
          height: h,
        },
      ]}>
      {variant === 'cloud' && <CloudShape w={w} h={h} />}
      {variant === 'mountain' && <MountainShape w={w} h={h} />}
      {variant === 'building' && <BuildingShape w={w} h={h} />}
      {variant === 'plane' && <PlaneShape w={w} h={h} />}
    </View>
  );
};

const CloudShape = ({w, h}: {w: number; h: number}) => (
  <View style={{width: w, height: h, alignItems: 'center', justifyContent: 'center'}}>
    <View style={{
      position: 'absolute',
      width: w + 6,
      height: h + 6,
      borderRadius: h / 2 + 3,
      backgroundColor: 'rgba(148,163,184,0.12)',
    }} />
    <View style={{
      width: w,
      height: h,
      borderRadius: h / 2,
      backgroundColor: 'rgba(203,213,225,0.7)',
      shadowColor: '#CBD5E1',
      shadowOffset: {width: 0, height: 0},
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 3,
    }} />
  </View>
);

const MountainShape = ({w, h}: {w: number; h: number}) => (
  <View style={{width: w, height: h, alignItems: 'center', justifyContent: 'flex-end'}}>
    <View style={{
      position: 'absolute',
      bottom: 0,
      width: w,
      height: h,
      backgroundColor: '#1E293B',
      borderRadius: 4,
      borderTopLeftRadius: 3,
      borderTopRightRadius: h * 0.4,
      shadowColor: '#334155',
      shadowOffset: {width: 0, height: -2},
      shadowOpacity: 0.4,
      shadowRadius: 4,
      elevation: 3,
    }}>
      {/* Snow cap */}
      <View style={{
        position: 'absolute',
        top: 2,
        right: 4,
        width: 12,
        height: 8,
        backgroundColor: 'rgba(226,232,240,0.5)',
        borderRadius: 4,
      }} />
      {/* Dark face */}
      <View style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: w * 0.5,
        height: h * 0.6,
        backgroundColor: '#0F172A',
        borderRadius: 3,
        borderTopRightRadius: h * 0.2,
        opacity: 0.4,
      }} />
    </View>
  </View>
);

const BuildingShape = ({w, h}: {w: number; h: number}) => (
  <View style={{width: w, height: h}}>
    <View style={{
      width: w,
      height: h,
      backgroundColor: '#334155',
      borderRadius: 4,
      shadowColor: '#475569',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 3,
    }}>
      {/* Windows grid */}
      <View style={{
        position: 'absolute', top: 5, left: 5,
        width: 5, height: 5, backgroundColor: '#FBBF24', borderRadius: 1,
      }} />
      <View style={{
        position: 'absolute', top: 5, right: 5,
        width: 5, height: 5, backgroundColor: '#FCD34D', borderRadius: 1,
      }} />
      <View style={{
        position: 'absolute', top: 14, left: 5,
        width: 5, height: 5, backgroundColor: '#FDE68A', borderRadius: 1, opacity: 0.7,
      }} />
      <View style={{
        position: 'absolute', top: 14, right: 5,
        width: 5, height: 5, backgroundColor: '#FBBF24', borderRadius: 1,
      }} />
      <View style={{
        position: 'absolute', bottom: 5, left: 5,
        width: 5, height: 5, backgroundColor: '#FCD34D', borderRadius: 1, opacity: 0.5,
      }} />
      <View style={{
        position: 'absolute', bottom: 5, right: 5,
        width: 5, height: 5, backgroundColor: '#FBBF24', borderRadius: 1,
      }} />
      {/* Roof antenna */}
      <View style={{
        position: 'absolute', top: -4, left: w / 2 - 1,
        width: 2, height: 6, backgroundColor: '#64748B',
      }} />
      <View style={{
        position: 'absolute', top: -6, left: w / 2 - 2,
        width: 4, height: 3, backgroundColor: '#EF4444', borderRadius: 2,
      }} />
    </View>
  </View>
);

const PlaneShape = ({w, h}: {w: number; h: number}) => (
  <View style={{width: w, height: h, alignItems: 'center', justifyContent: 'center'}}>
    {/* Glow behind enemy plane */}
    <View style={{
      position: 'absolute',
      width: w * 0.7,
      height: h * 0.7,
      backgroundColor: 'rgba(239,68,68,0.15)',
      borderRadius: w * 0.35,
    }} />
    {/* Body */}
    <View style={{
      width: 12,
      height: h * 0.65,
      backgroundColor: '#EF4444',
      borderRadius: 6,
      shadowColor: '#EF4444',
      shadowOffset: {width: 0, height: 0},
      shadowOpacity: 0.4,
      shadowRadius: 4,
      elevation: 3,
    }} />
    {/* Wings */}
    <View style={{
      position: 'absolute',
      top: h * 0.32,
      width: w * 0.85,
      height: 7,
      backgroundColor: '#DC2626',
      borderRadius: 3,
    }} />
    {/* Cockpit */}
    <View style={{
      position: 'absolute',
      top: h * 0.15,
      width: 7,
      height: 8,
      backgroundColor: '#FCA5A5',
      borderRadius: 4,
    }} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
  },
});

export default React.memo(Obstacle);
