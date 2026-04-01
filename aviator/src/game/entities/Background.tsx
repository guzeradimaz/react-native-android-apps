import React from 'react';
import {View, StyleSheet} from 'react-native';
import {
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  LANE_POSITIONS,
  LANE_WIDTH,
  ROAD_LINE_HEIGHT,
  ROAD_LINE_GAP,
  ROAD_LINE_WIDTH,
} from '../constants';

interface BackgroundProps {
  scrollOffset: number;
}

const REPEAT = ROAD_LINE_HEIGHT + ROAD_LINE_GAP;
const LINE_COUNT = Math.ceil(SCREEN_HEIGHT / REPEAT) + 2;

// Static decorative stars
const STARS = Array.from({length: 20}, () => ({
  x: Math.random() * SCREEN_WIDTH,
  y: Math.random() * SCREEN_HEIGHT,
  size: 1 + Math.random() * 2.5,
  opacity: 0.1 + Math.random() * 0.35,
}));

const Background: React.FC<BackgroundProps> = ({scrollOffset}) => {
  const offset = scrollOffset % REPEAT;
  const dashes = [];
  for (let i = -1; i < LINE_COUNT; i++) {
    const y = i * REPEAT + offset;
    dashes.push(
      <View
        key={`dl_${i}`}
        style={[
          styles.dashLine,
          {top: y, left: (LANE_POSITIONS[0] + LANE_POSITIONS[1]) / 2 - 1},
        ]}
      />,
    );
    dashes.push(
      <View
        key={`dr_${i}`}
        style={[
          styles.dashLine,
          {top: y, left: (LANE_POSITIONS[1] + LANE_POSITIONS[2]) / 2 - 1},
        ]}
      />,
    );
  }

  return (
    <View style={styles.container}>
      {/* Static stars */}
      {STARS.map((s, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            borderRadius: s.size,
            backgroundColor: '#CBD5E1',
            opacity: s.opacity,
          }}
        />
      ))}

      {/* Side borders */}
      <View style={[styles.sideBorder, {left: LANE_POSITIONS[0] - LANE_WIDTH / 2 - 1}]} />
      <View style={[styles.sideBorder, {left: LANE_POSITIONS[2] + LANE_WIDTH / 2}]} />

      {/* Scrolling lane dashes */}
      {dashes}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: '#0A1628',
  },
  sideBorder: {
    position: 'absolute',
    top: 0,
    width: 1.5,
    height: SCREEN_HEIGHT,
    backgroundColor: 'rgba(239,68,68,0.25)',
  },
  dashLine: {
    position: 'absolute',
    width: ROAD_LINE_WIDTH,
    height: ROAD_LINE_HEIGHT,
    backgroundColor: 'rgba(148,163,184,0.15)',
    borderRadius: 2,
  },
});

export default React.memo(Background);
