import React from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';

const {width} = Dimensions.get('window');
const DOC_WIDTH = width * 0.85;
const DOC_HEIGHT = DOC_WIDTH * 1.414; // A4 ratio
const CORNER_SIZE = 24;
const CORNER_THICKNESS = 3;

export function CameraOverlay() {
  return (
    <View style={styles.overlay} pointerEvents="none">
      {/* Document frame corners */}
      <View style={styles.frame}>
        {/* Top-left */}
        <View style={[styles.corner, styles.topLeft]}>
          <View style={[styles.cornerH, styles.cornerTop]} />
          <View style={[styles.cornerV, styles.cornerLeftSide]} />
        </View>
        {/* Top-right */}
        <View style={[styles.corner, styles.topRight]}>
          <View style={[styles.cornerH, styles.cornerTop, {alignSelf: 'flex-end'}]} />
          <View style={[styles.cornerV, {alignSelf: 'flex-end'}]} />
        </View>
        {/* Bottom-left */}
        <View style={[styles.corner, styles.bottomLeft]}>
          <View style={[styles.cornerV, styles.cornerLeftSide]} />
          <View style={[styles.cornerH, {alignSelf: 'flex-start'}]} />
        </View>
        {/* Bottom-right */}
        <View style={[styles.corner, styles.bottomRight]}>
          <View style={[styles.cornerV, {alignSelf: 'flex-end'}]} />
          <View style={[styles.cornerH, {alignSelf: 'flex-end'}]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frame: {
    width: DOC_WIDTH,
    height: DOC_HEIGHT,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: CORNER_SIZE,
    height: CORNER_SIZE,
  },
  topLeft: {
    top: 0,
    left: 0,
  },
  topRight: {
    top: 0,
    right: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    justifyContent: 'flex-end',
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    justifyContent: 'flex-end',
  },
  cornerH: {
    width: CORNER_SIZE,
    height: CORNER_THICKNESS,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
  },
  cornerV: {
    width: CORNER_THICKNESS,
    height: CORNER_SIZE,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
  },
  cornerTop: {
    alignSelf: 'flex-start',
  },
  cornerLeftSide: {
    alignSelf: 'flex-start',
  },
});
