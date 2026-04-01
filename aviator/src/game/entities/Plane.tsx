import React from 'react';
import {View, StyleSheet} from 'react-native';

interface PlaneProps {
  position: {x: number; y: number};
  targetX: number;
  width: number;
  height: number;
}

const Plane: React.FC<PlaneProps> = ({position, targetX, width: w, height: h}) => {
  const dx = targetX - position.x;
  const tilt = Math.max(-18, Math.min(18, dx * 2.5));

  return (
    <View
      style={[
        styles.container,
        {
          left: position.x - w / 2,
          top: position.y - h / 2,
          width: w,
          height: h,
          transform: [{rotate: `${tilt}deg`}],
        },
      ]}>
      {/* === GLOW AURA (layered views for Android) === */}
      <View style={styles.auraOuter} />
      <View style={styles.auraInner} />

      {/* === ENGINE EXHAUST === */}
      <View style={styles.exhaust1} />
      <View style={styles.exhaust2} />
      <View style={styles.exhaust3} />

      {/* === TAIL FINS === */}
      <View style={styles.tailL} />
      <View style={styles.tailR} />

      {/* === FUSELAGE (main body) === */}
      <View style={styles.body} />
      {/* Highlight stripe */}
      <View style={styles.bodyStripe} />

      {/* === WINGS === */}
      <View style={styles.wingL} />
      <View style={styles.wingR} />

      {/* === WING TIPS (red) === */}
      <View style={styles.tipL} />
      <View style={styles.tipR} />

      {/* === COCKPIT === */}
      <View style={styles.cockpitGlow} />
      <View style={styles.cockpit} />

      {/* === NOSE === */}
      <View style={styles.nose} />
    </View>
  );
};

// Container is 64x80
const styles = StyleSheet.create({
  container: {
    position: 'absolute',
  },

  // Glow layers (visible on Android without shadow)
  auraOuter: {
    position: 'absolute',
    top: 4,
    left: 2,
    width: 60,
    height: 72,
    borderRadius: 30,
    backgroundColor: 'rgba(96,165,250,0.08)',
  },
  auraInner: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 48,
    height: 64,
    borderRadius: 24,
    backgroundColor: 'rgba(96,165,250,0.06)',
  },

  // Engine exhaust (bottom)
  exhaust1: {
    position: 'absolute',
    bottom: -16,
    left: 18,
    width: 28,
    height: 22,
    borderRadius: 14,
    backgroundColor: 'rgba(239,68,68,0.12)',
  },
  exhaust2: {
    position: 'absolute',
    bottom: -10,
    left: 22,
    width: 20,
    height: 16,
    borderRadius: 10,
    backgroundColor: 'rgba(248,113,113,0.3)',
  },
  exhaust3: {
    position: 'absolute',
    bottom: -4,
    left: 26,
    width: 12,
    height: 10,
    borderRadius: 6,
    backgroundColor: '#F87171',
  },

  // Tail fins
  tailL: {
    position: 'absolute',
    bottom: 6,
    left: 4,
    width: 18,
    height: 8,
    borderRadius: 3,
    backgroundColor: '#94A3B8',
  },
  tailR: {
    position: 'absolute',
    bottom: 6,
    right: 4,
    width: 18,
    height: 8,
    borderRadius: 3,
    backgroundColor: '#94A3B8',
  },

  // Main fuselage
  body: {
    position: 'absolute',
    top: 8,
    left: 18,
    width: 28,
    height: 58,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    elevation: 6,
  },
  bodyStripe: {
    position: 'absolute',
    top: 14,
    left: 29,
    width: 6,
    height: 44,
    borderRadius: 3,
    backgroundColor: '#E2E8F0',
  },

  // Wings
  wingL: {
    position: 'absolute',
    top: 34,
    left: -4,
    width: 28,
    height: 14,
    borderRadius: 4,
    borderTopLeftRadius: 2,
    borderBottomLeftRadius: 7,
    backgroundColor: '#CBD5E1',
    elevation: 4,
  },
  wingR: {
    position: 'absolute',
    top: 34,
    right: -4,
    width: 28,
    height: 14,
    borderRadius: 4,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 7,
    backgroundColor: '#CBD5E1',
    elevation: 4,
  },

  // Red wing tips
  tipL: {
    position: 'absolute',
    top: 37,
    left: -6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  tipR: {
    position: 'absolute',
    top: 37,
    right: -6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },

  // Cockpit
  cockpitGlow: {
    position: 'absolute',
    top: 6,
    left: 20,
    width: 24,
    height: 22,
    borderRadius: 12,
    backgroundColor: 'rgba(96,165,250,0.2)',
  },
  cockpit: {
    position: 'absolute',
    top: 9,
    left: 23,
    width: 18,
    height: 16,
    borderRadius: 9,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    backgroundColor: '#60A5FA',
    elevation: 3,
  },

  // Nose
  nose: {
    position: 'absolute',
    top: 2,
    left: 25,
    width: 14,
    height: 12,
    borderRadius: 7,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    backgroundColor: '#F1F5F9',
    elevation: 2,
  },
});

export default React.memo(Plane);
