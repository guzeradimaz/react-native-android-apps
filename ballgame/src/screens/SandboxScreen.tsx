import React, {useState, useRef, useCallback, useEffect} from 'react';
import {View, Text, StyleSheet, useWindowDimensions, TouchableOpacity} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {GameEngine} from 'react-native-game-engine';
import Matter from 'matter-js';
import {Physics} from '../systems/Physics';
import {BallSpawner, resetBallCounter} from '../systems/BallSpawner';
import {Cleanup} from '../systems/Cleanup';
import {createSandbox} from '../utils/entities';
import {Colors, Spacing, FontSize} from '../constants/theme';
import {AppSettings, GameEntities} from '../types';
import {DEFAULT_RESTITUTION, BALL_RADIUS} from '../constants/physics';
import {Ball} from '../components/renderers/Ball';

interface SandboxScreenProps {
  settings: AppSettings;
}

export function SandboxScreen({settings}: SandboxScreenProps) {
  const {width, height} = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const colors = settings.darkMode ? Colors.dark : Colors.light;
  const gameEngineRef = useRef<any>(null);

  const [gravity, setGravity] = useState(1);
  const [restitution, setRestitution] = useState(DEFAULT_RESTITUTION);
  const [ballCount, setBallCount] = useState(0);

  const arenaHeight = height - insets.top - insets.bottom - 220;

  const setupEntities = useCallback(() => {
    resetBallCounter();
    return createSandbox(width, arenaHeight, gravity);
  }, [width, arenaHeight, gravity]);

  const [entities, setEntities] = useState<GameEntities>(() => setupEntities());

  const clearBalls = useCallback(() => {
    if (!gameEngineRef.current) {return;}
    const current = entities;
    const keysToRemove = Object.keys(current).filter(k => k.startsWith('ball_'));
    keysToRemove.forEach(key => {
      const entity = current[key] as any;
      if (entity.body) {
        Matter.World.remove(current.physics.world, entity.body);
      }
      delete current[key];
    });
    resetBallCounter();
    setBallCount(0);
    gameEngineRef.current.swap({...current});
  }, [entities]);

  const resetSandbox = useCallback(() => {
    const newEntities = setupEntities();
    setEntities(newEntities);
    setBallCount(0);
    if (gameEngineRef.current) {
      gameEngineRef.current.swap(newEntities);
    }
  }, [setupEntities]);

  useEffect(() => {
    if (entities.physics) {
      entities.physics.engine.gravity.y = gravity;
    }
  }, [gravity, entities]);

  const handleEvent = useCallback((event: any) => {
    if (event.type === 'ball_spawned') {
      setBallCount(prev => prev + 1);
    }
  }, []);

  // Custom ball spawner that uses current restitution
  const SandboxBallSpawner = useCallback((ents: GameEntities, args: any) => {
    const {touches} = args;
    let counter = Object.keys(ents).filter(k => k.startsWith('ball_')).length;

    touches
      .filter((t: any) => t.type === 'press')
      .forEach((t: any) => {
        if (counter >= 25) {return;}

        const world = ents.physics.world;
        const colorIndex = counter % Colors.dark.ballColors.length;
        const color = Colors.dark.ballColors[colorIndex];

        const ball = Matter.Bodies.circle(t.event.pageX, t.event.pageY, BALL_RADIUS, {
          restitution: restitution,
          friction: 0.01,
          frictionAir: 0.01,
          density: 0.001,
        });

        Matter.World.add(world, ball);
        ents[`ball_${Date.now()}_${counter}`] = {
          body: ball,
          radius: BALL_RADIUS,
          color,
          renderer: Ball,
        };
        counter++;
        args.dispatch({type: 'ball_spawned'});
      });

    return ents;
  }, [restitution]);

  return (
    <View style={[styles.container, {backgroundColor: colors.background, paddingTop: insets.top}]}>
      <View style={[styles.header, {backgroundColor: colors.surface, borderBottomColor: colors.border}]}>
        <Text style={[styles.title, {color: colors.text}]}>Sandbox</Text>
        <Text style={[styles.subtitle, {color: colors.textSecondary}]}>
          Tap to spawn balls • {ballCount} balls
        </Text>
      </View>

      <View style={[styles.arena, {height: arenaHeight}]}>
        <GameEngine
          ref={gameEngineRef}
          systems={[Physics, SandboxBallSpawner, Cleanup]}
          entities={entities}
          running={true}
          onEvent={handleEvent}
          style={styles.gameEngine}
        />
      </View>

      <View style={[styles.controls, {backgroundColor: colors.surface, borderTopColor: colors.border}]}>
        <View style={styles.sliderRow}>
          <Text style={[styles.sliderLabel, {color: colors.text}]}>Gravity</Text>
          <View style={styles.sliderContainer}>
            <View style={[styles.sliderTrack, {backgroundColor: colors.border}]}>
              <View style={[styles.sliderFill, {width: `${(gravity / 3) * 100}%`, backgroundColor: colors.accent}]} />
            </View>
          </View>
          <Text style={[styles.sliderValue, {color: colors.gold}]}>{gravity.toFixed(1)}</Text>
          <View style={styles.sliderButtons}>
            <TouchableOpacity onPress={() => setGravity(Math.max(0, gravity - 0.2))} style={[styles.smallBtn, {backgroundColor: colors.card}]}>
              <Text style={{color: colors.text, fontWeight: '700'}}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setGravity(Math.min(3, gravity + 0.2))} style={[styles.smallBtn, {backgroundColor: colors.card}]}>
              <Text style={{color: colors.text, fontWeight: '700'}}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sliderRow}>
          <Text style={[styles.sliderLabel, {color: colors.text}]}>Bounce</Text>
          <View style={styles.sliderContainer}>
            <View style={[styles.sliderTrack, {backgroundColor: colors.border}]}>
              <View style={[styles.sliderFill, {width: `${restitution * 100}%`, backgroundColor: colors.accent}]} />
            </View>
          </View>
          <Text style={[styles.sliderValue, {color: colors.gold}]}>{restitution.toFixed(1)}</Text>
          <View style={styles.sliderButtons}>
            <TouchableOpacity onPress={() => setRestitution(Math.max(0, restitution - 0.1))} style={[styles.smallBtn, {backgroundColor: colors.card}]}>
              <Text style={{color: colors.text, fontWeight: '700'}}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setRestitution(Math.min(1, restitution + 0.1))} style={[styles.smallBtn, {backgroundColor: colors.card}]}>
              <Text style={{color: colors.text, fontWeight: '700'}}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.btn, {backgroundColor: colors.card}]} onPress={clearBalls}>
            <Text style={[styles.btnText, {color: colors.text}]}>Clear</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, {backgroundColor: colors.accent}]} onPress={resetSandbox}>
            <Text style={[styles.btnText, {color: '#fff'}]}>Reset</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
  },
  title: {fontSize: FontSize.lg, fontWeight: '700'},
  subtitle: {fontSize: FontSize.sm, marginTop: 2},
  arena: {flex: 1, overflow: 'hidden'},
  gameEngine: {flex: 1},
  controls: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderTopWidth: 1,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  sliderLabel: {fontSize: 13, fontWeight: '600', width: 55},
  sliderContainer: {flex: 1, height: 6, justifyContent: 'center'},
  sliderTrack: {height: 4, borderRadius: 2},
  sliderFill: {height: 4, borderRadius: 2},
  sliderValue: {fontSize: 13, fontWeight: '700', width: 32, textAlign: 'right'},
  sliderButtons: {flexDirection: 'row', gap: 4},
  smallBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: 4,
  },
  btn: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {fontSize: FontSize.md, fontWeight: '600'},
});
