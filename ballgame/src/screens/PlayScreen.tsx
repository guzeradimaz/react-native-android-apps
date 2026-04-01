import React, {useState, useRef, useCallback, useEffect, useMemo} from 'react';
import {View, Text, StyleSheet, useWindowDimensions, TouchableOpacity, Animated} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {GameEngine} from 'react-native-game-engine';
import {Physics} from '../systems/Physics';
import {BallSpawner, resetBallCounter} from '../systems/BallSpawner';
import {CollisionHandler, setupCollisionListener, resetCollisionListener} from '../systems/CollisionHandler';
import {Cleanup, resetCleanup} from '../systems/Cleanup';
import {createLevel} from '../utils/entities';
import {LEVELS, CHALLENGES} from '../constants/levels';
import {Colors, Spacing, FontSize} from '../constants/theme';
import {LAUNCH_ZONE_HEIGHT} from '../constants/physics';
import {AppSettings, GameEntities} from '../types';
import {StorageService} from '../services/StorageService';

interface PlayScreenProps {
  settings: AppSettings;
}

export function PlayScreen({settings}: PlayScreenProps) {
  const {width, height} = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const colors = settings.darkMode ? Colors.dark : Colors.light;

  const [currentLevel, setCurrentLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [ballsUsed, setBallsUsed] = useState(0);
  const [targetsHit, setTargetsHit] = useState(0);
  const [levelComplete, setLevelComplete] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [running, setRunning] = useState(true);
  const gameEngineRef = useRef<any>(null);
  const completeAnim = useRef(new Animated.Value(0)).current;
  const arenaRef = useRef<View>(null);
  const arenaTopRef = useRef(0);
  const autoResetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scoreRef = useRef(0);
  const ballsUsedRef = useRef(0);
  const targetsHitRef = useRef(0);

  const arenaHeight = height - insets.top - insets.bottom - 160;
  const level = LEVELS[currentLevel];
  const totalTargets = level.targets.length;
  const launchZoneH = arenaHeight * LAUNCH_ZONE_HEIGHT;

  const attachMeta = useCallback((entities: GameEntities) => {
    // _launchZone uses absolute screen coordinates for pageY comparison
    (entities as any)._launchZone = {
      top: arenaTopRef.current,
      bottom: arenaTopRef.current + launchZoneH,
    };
    (entities as any)._maxBalls = level.maxBalls;
    return entities;
  }, [launchZoneH, level.maxBalls]);

  const setupEntities = useCallback(() => {
    resetBallCounter();
    resetCollisionListener();
    resetCleanup();
    const entities = createLevel(width, arenaHeight, level);
    setupCollisionListener(entities.physics.engine);
    attachMeta(entities);
    return entities;
  }, [width, arenaHeight, level, attachMeta]);

  const [entities, setEntities] = useState<GameEntities>(() => setupEntities());

  const handleArenaLayout = useCallback(() => {
    arenaRef.current?.measureInWindow((_x, y) => {
      arenaTopRef.current = y;
      // Update launch zone in current entities
      if (entities.physics) {
        (entities as any)._launchZone = {
          top: y,
          bottom: y + launchZoneH,
        };
        (entities as any)._maxBalls = level.maxBalls;
      }
    });
  }, [entities, launchZoneH]);

  useEffect(() => {
    if (autoResetTimer.current) {
      clearTimeout(autoResetTimer.current);
      autoResetTimer.current = null;
    }
    const newEntities = setupEntities();
    setEntities(newEntities);
    setScore(0);
    setBallsUsed(0);
    setTargetsHit(0);
    setLevelComplete(false);
    setShowHint(true);
    setRunning(true);
    scoreRef.current = 0;
    ballsUsedRef.current = 0;
    targetsHitRef.current = 0;
    completeAnim.setValue(0);
    if (gameEngineRef.current) {
      gameEngineRef.current.swap(newEntities);
    }
  }, [currentLevel, setupEntities, completeAnim]);

  // Level complete animation
  useEffect(() => {
    if (levelComplete) {
      Animated.spring(completeAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 60,
        friction: 8,
      }).start();
    }
  }, [levelComplete, completeAnim]);

  // Cleanup auto-reset timer
  useEffect(() => {
    return () => {
      if (autoResetTimer.current) {
        clearTimeout(autoResetTimer.current);
      }
    };
  }, []);

  const resetLevel = useCallback(() => {
    if (autoResetTimer.current) {
      clearTimeout(autoResetTimer.current);
      autoResetTimer.current = null;
    }
    const newEntities = setupEntities();
    setEntities(newEntities);
    setScore(0);
    setBallsUsed(0);
    setTargetsHit(0);
    scoreRef.current = 0;
    ballsUsedRef.current = 0;
    targetsHitRef.current = 0;
    setLevelComplete(false);
    setShowHint(true);
    setRunning(true);
    completeAnim.setValue(0);
    if (gameEngineRef.current) {
      gameEngineRef.current.swap(newEntities);
    }
  }, [setupEntities, completeAnim]);

  const evaluateChallenges = useCallback((finalScore: number, finalBalls: number, finalTargets: number) => {
    const levelId = level.id;
    const relevant = CHALLENGES.filter(c => c.levelId === levelId);
    if (relevant.length === 0) {return;}

    StorageService.getStats().then(stats => {
      const updatedStars = {...stats.challengeStars};
      let changed = false;

      relevant.forEach(challenge => {
        let earned = 0;
        switch (challenge.condition) {
          case 'hit_all_targets':
            if (finalTargets >= challenge.value) {
              earned = finalBalls <= level.maxBalls * 0.3 ? 3 : finalBalls <= level.maxBalls * 0.6 ? 2 : 1;
            }
            break;
          case 'max_balls':
            if (finalBalls <= challenge.value) {
              earned = 3;
            } else if (finalBalls <= challenge.value + 1) {
              earned = 2;
            } else if (finalTargets >= totalTargets) {
              earned = 1;
            }
            break;
          case 'score_threshold':
            if (finalScore >= challenge.value) {
              earned = finalScore >= challenge.value * 2 ? 3 : finalScore >= challenge.value * 1.5 ? 2 : 1;
            }
            break;
        }
        if (earned > (updatedStars[challenge.id] || 0)) {
          updatedStars[challenge.id] = earned;
          changed = true;
        }
      });

      if (changed) {
        StorageService.saveStats({...stats, challengeStars: updatedStars});
      }
    });
  }, [level, totalTargets]);

  const handleEvent = useCallback((event: any) => {
    if (event.type === 'target_hit') {
      setShowHint(false);
      setScore(prev => {
        const newScore = prev + event.points;
        scoreRef.current = newScore;
        StorageService.getStats().then(stats => {
          StorageService.saveStats({
            ...stats,
            targetsHit: stats.targetsHit + 1,
            totalScore: stats.totalScore + event.points,
            bestScore: Math.max(stats.bestScore, newScore),
          });
        });
        return newScore;
      });
      setTargetsHit(prev => {
        const newHits = prev + 1;
        targetsHitRef.current = newHits;
        if (newHits >= totalTargets) {
          setLevelComplete(true);
          evaluateChallenges(scoreRef.current, ballsUsedRef.current, newHits);
        }
        return newHits;
      });
    }
    if (event.type === 'ball_spawned') {
      setShowHint(false);
      setBallsUsed(prev => {
        const newCount = prev + 1;
        ballsUsedRef.current = newCount;
        StorageService.getStats().then(stats => {
          StorageService.saveStats({
            ...stats,
            ballsLaunched: stats.ballsLaunched + 1,
          });
        });
        return newCount;
      });
    }
    if (event.type === 'balls_exhausted') {
      // All balls used and none left on screen — auto reset after delay
      if (!autoResetTimer.current) {
        autoResetTimer.current = setTimeout(() => {
          resetLevel();
        }, 2000);
      }
    }
  }, [totalTargets, resetLevel, evaluateChallenges]);

  const nextLevel = useCallback(() => {
    if (currentLevel < LEVELS.length - 1) {
      setCurrentLevel(prev => prev + 1);
    }
  }, [currentLevel]);

  const prevLevel = useCallback(() => {
    if (currentLevel > 0) {
      setCurrentLevel(prev => prev - 1);
    }
  }, [currentLevel]);

  // Background grid dots
  const gridDots = useMemo(() => {
    const dots = [];
    const spacing = 40;
    for (let gx = spacing; gx < width; gx += spacing) {
      for (let gy = spacing; gy < arenaHeight; gy += spacing) {
        dots.push(
          <View
            key={`${gx}-${gy}`}
            style={{
              position: 'absolute',
              left: gx - 1,
              top: gy - 1,
              width: 2,
              height: 2,
              borderRadius: 1,
              backgroundColor: colors.border + '40',
            }}
          />,
        );
      }
    }
    return dots;
  }, [width, arenaHeight, colors.border]);

  return (
    <View style={[styles.container, {backgroundColor: colors.background, paddingTop: insets.top}]}>
      {/* Header */}
      <View style={[styles.header, {backgroundColor: colors.surface, borderBottomColor: colors.border}]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.levelTitle, {color: colors.text}]}>
              Level {level.id}: {level.name}
            </Text>
            <Text style={[styles.description, {color: colors.textSecondary}]}>
              {level.description}
            </Text>
          </View>
          <View style={styles.headerStats}>
            <Text style={[styles.scoreText, {color: colors.gold}]}>
              {score}
            </Text>
            <Text style={[styles.scoreLabel, {color: colors.textSecondary}]}>points</Text>
          </View>
        </View>
        {/* Progress bar */}
        <View style={[styles.progressContainer, {backgroundColor: colors.border}]}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${totalTargets > 0 ? (targetsHit / totalTargets) * 100 : 0}%`,
                backgroundColor: targetsHit >= totalTargets ? '#4caf50' : colors.accent,
              },
            ]}
          />
        </View>
        <View style={styles.headerRow}>
          <Text style={[styles.statsText, {color: colors.textSecondary}]}>
            Targets: {targetsHit}/{totalTargets}
          </Text>
          <Text style={[styles.statsText, {color: colors.textSecondary}]}>
            Balls: {ballsUsed}/{level.maxBalls}
          </Text>
        </View>
      </View>

      {/* Game Arena */}
      <View ref={arenaRef} onLayout={handleArenaLayout} style={[styles.arena, {height: arenaHeight}]}>
        {/* Background grid */}
        <View style={StyleSheet.absoluteFill}>
          {gridDots}
        </View>

        {/* Launch zone indicator */}
        <View
          style={[
            styles.launchZone,
            {
              height: launchZoneH,
              borderBottomColor: colors.accent + '40',
              backgroundColor: colors.accent + '08',
            },
          ]}
          pointerEvents="none">
          {showHint && (
            <Text style={[styles.hintText, {color: colors.accent + '90'}]}>
              TAP HERE TO LAUNCH
            </Text>
          )}
        </View>

        {/* Floor line */}
        <View
          style={[
            styles.floorLine,
            {
              bottom: 0,
              backgroundColor: colors.border + '60',
            },
          ]}
          pointerEvents="none"
        />

        {/* Game Engine */}
        <GameEngine
          ref={gameEngineRef}
          systems={[Physics, BallSpawner, CollisionHandler, Cleanup]}
          entities={entities}
          running={running}
          onEvent={handleEvent}
          style={StyleSheet.absoluteFill}
        />

        {/* Level Complete Overlay */}
        {levelComplete && (
          <Animated.View
            style={[
              styles.completeOverlay,
              {
                opacity: completeAnim,
                transform: [
                  {
                    scale: completeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.5, 1],
                    }),
                  },
                ],
              },
            ]}>
            <View style={[styles.completeCard, {backgroundColor: colors.surface + 'F0'}]}>
              <Text style={[styles.completeTitle, {color: '#4caf50'}]}>
                Level Complete!
              </Text>
              <Text style={[styles.completeScore, {color: colors.gold}]}>
                Score: {score}
              </Text>
              <Text style={[styles.completeBalls, {color: colors.textSecondary}]}>
                Balls used: {ballsUsed}
              </Text>
              <View style={styles.completeButtons}>
                <TouchableOpacity
                  style={[styles.completeBtn, {backgroundColor: colors.card}]}
                  onPress={resetLevel}>
                  <Text style={[styles.completeBtnText, {color: colors.text}]}>Retry</Text>
                </TouchableOpacity>
                {currentLevel < LEVELS.length - 1 && (
                  <TouchableOpacity
                    style={[styles.completeBtn, {backgroundColor: '#4caf50'}]}
                    onPress={nextLevel}>
                    <Text style={[styles.completeBtnText, {color: '#fff'}]}>Next Level</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </Animated.View>
        )}
      </View>

      {/* Controls */}
      <View style={[styles.controls, {backgroundColor: colors.surface, borderTopColor: colors.border}]}>
        <TouchableOpacity
          style={[styles.navButton, {backgroundColor: colors.card, opacity: currentLevel === 0 ? 0.3 : 1}]}
          onPress={prevLevel}
          disabled={currentLevel === 0}>
          <Text style={[styles.navArrow, {color: colors.text}]}>{'<'}</Text>
        </TouchableOpacity>

        <View style={styles.controlsCenter}>
          <TouchableOpacity
            style={[styles.resetButton, {backgroundColor: colors.accent}]}
            onPress={resetLevel}>
            <Text style={[styles.resetText, {color: '#fff'}]}>Complete</Text>
          </TouchableOpacity>
          <Text style={[styles.levelIndicator, {color: colors.textSecondary}]}>
            {currentLevel + 1} of {LEVELS.length}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.navButton, {backgroundColor: colors.card, opacity: currentLevel === LEVELS.length - 1 ? 0.3 : 1}]}
          onPress={nextLevel}
          disabled={currentLevel === LEVELS.length - 1}>
          <Text style={[styles.navArrow, {color: colors.text}]}>{'>'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerStats: {
    alignItems: 'center',
  },
  levelTitle: {
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  description: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  scoreText: {
    fontSize: FontSize.xl,
    fontWeight: '800',
  },
  scoreLabel: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  progressContainer: {
    height: 4,
    borderRadius: 2,
    marginVertical: 6,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
  statsText: {
    fontSize: FontSize.sm,
  },
  arena: {
    flex: 1,
    overflow: 'hidden',
  },
  launchZone: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  hintText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
  },
  floorLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    zIndex: 1,
  },
  completeOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  completeCard: {
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    minWidth: 250,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  completeTitle: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 8,
  },
  completeScore: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  completeBalls: {
    fontSize: 14,
    marginBottom: 20,
  },
  completeButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  completeBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  completeBtnText: {
    fontSize: 16,
    fontWeight: '700',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderTopWidth: 1,
  },
  navButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navArrow: {
    fontSize: 20,
    fontWeight: '700',
  },
  controlsCenter: {
    alignItems: 'center',
    gap: 2,
  },
  resetButton: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
  },
  resetText: {
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  levelIndicator: {
    fontSize: 11,
    fontWeight: '600',
  },
});
