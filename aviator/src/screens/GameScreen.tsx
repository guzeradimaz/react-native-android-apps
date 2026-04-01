import React, {useCallback, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import {GameEngine} from 'react-native-game-engine';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {createEntities} from '../game/engine';
import PhysicsSystem from '../game/systems/PhysicsSystem';
import BackgroundSystem from '../game/systems/BackgroundSystem';
import ObstacleSystem from '../game/systems/ObstacleSystem';
import BonusSystem from '../game/systems/BonusSystem';
import CollisionSystem from '../game/systems/CollisionSystem';
import ScoreSystem from '../game/systems/ScoreSystem';
import {useAppState} from '../hooks/useAppState';
import {colors} from '../theme';

type GameState = 'menu' | 'playing' | 'gameover';

export default function GameScreen() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const engineRef = useRef<any>(null);
  const scoreRef = useRef(0);
  const coinsRef = useRef(0);
  const obstaclesRef = useRef(0);
  const {state, dispatch} = useAppState();
  const insets = useSafeAreaInsets();

  const startGame = useCallback(() => {
    setScore(0);
    setCoins(0);
    scoreRef.current = 0;
    coinsRef.current = 0;
    obstaclesRef.current = 0;
    setGameState('playing');
    if (engineRef.current) {
      engineRef.current.swap(createEntities());
    }
  }, []);

  const onEvent = useCallback(
    (e: any) => {
      if (e.type === 'game-over') {
        setGameState('gameover');
        if (engineRef.current) {
          engineRef.current.stop();
        }
        dispatch({
          type: 'GAME_OVER',
          score: scoreRef.current + coinsRef.current,
          obstaclesPassed: obstaclesRef.current,
        });
      } else if (e.type === 'score') {
        scoreRef.current += (e.value || 1);
        setScore(scoreRef.current + coinsRef.current);
      } else if (e.type === 'bonus') {
        coinsRef.current += (e.value || 1);
        setScore(scoreRef.current + coinsRef.current);
        setCoins(coinsRef.current);
      } else if (e.type === 'obstacle-passed') {
        obstaclesRef.current += 1;
      }
    },
    [dispatch],
  );

  const totalScore = score;

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {gameState === 'playing' && (
        <GameEngine
          ref={engineRef}
          style={styles.engine}
          systems={[
            PhysicsSystem,
            BackgroundSystem,
            ObstacleSystem,
            BonusSystem,
            CollisionSystem,
            ScoreSystem,
          ]}
          entities={createEntities()}
          onEvent={onEvent}
          running={true}
        />
      )}

      {/* Score HUD */}
      {gameState === 'playing' && (
        <View style={[styles.scoreHud, {top: insets.top + 12}]}>
          <View style={styles.scoreGlass}>
            <Text style={styles.scoreText}>{totalScore}</Text>
          </View>
          {coins > 0 && (
            <View style={styles.coinsGlass}>
              <Text style={styles.coinsText}>+{coins}</Text>
            </View>
          )}
        </View>
      )}

      {/* Menu overlay */}
      {gameState === 'menu' && (
        <View style={styles.overlay}>
          <View style={styles.glassCard}>
            <Text style={styles.title}>AVIATOR</Text>
            <Text style={styles.subtitle}>Sky Runner</Text>

            <TouchableOpacity style={styles.playButton} onPress={startGame}>
              <Text style={styles.playButtonText}>PLAY</Text>
            </TouchableOpacity>

            <Text style={styles.hint}>Swipe or tap to switch lanes</Text>

            {state.stats.bestScore > 0 && (
              <View style={styles.bestScoreWrap}>
                <Text style={styles.bestScoreLabel}>BEST</Text>
                <Text style={styles.bestScoreValue}>{state.stats.bestScore}</Text>
              </View>
            )}
          </View>
        </View>
      )}

      {/* Game over overlay */}
      {gameState === 'gameover' && (
        <View style={styles.overlay}>
          <View style={styles.glassCard}>
            <Text style={styles.gameOverTitle}>GAME OVER</Text>

            <Text style={styles.finalScore}>{totalScore}</Text>
            <Text style={styles.finalScoreLabel}>points</Text>

            {totalScore >= state.stats.bestScore && totalScore > 0 && (
              <View style={styles.newRecordBadge}>
                <Text style={styles.newRecordText}>NEW RECORD</Text>
              </View>
            )}

            <View style={styles.bestScoreWrap}>
              <Text style={styles.bestScoreLabel}>BEST</Text>
              <Text style={styles.bestScoreValue}>
                {Math.max(state.stats.bestScore, totalScore)}
              </Text>
            </View>

            <TouchableOpacity style={styles.playButton} onPress={startGame}>
              <Text style={styles.playButtonText}>PLAY AGAIN</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1628',
  },
  engine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  // === Score HUD ===
  scoreHud: {
    position: 'absolute',
    alignSelf: 'center',
    alignItems: 'center',
  },
  scoreGlass: {
    backgroundColor: 'rgba(10,22,40,0.7)',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.12)',
  },
  scoreText: {
    fontSize: 42,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  coinsGlass: {
    marginTop: 4,
    backgroundColor: 'rgba(251,191,36,0.15)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 2,
  },
  coinsText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FBBF24',
  },

  // === Overlay ===
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(6,14,26,0.8)',
  },

  // === Glass Card ===
  glassCard: {
    backgroundColor: 'rgba(15,36,64,0.85)',
    borderRadius: 28,
    paddingVertical: 36,
    paddingHorizontal: 40,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.1)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 12},
        shadowOpacity: 0.4,
        shadowRadius: 20,
      },
      android: {
        elevation: 20,
      },
    }),
    minWidth: 280,
  },

  // === Menu ===
  title: {
    fontSize: 40,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 6,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(148,163,184,0.6)',
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 28,
  },
  playButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 44,
    paddingVertical: 14,
    borderRadius: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#EF4444',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.4,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
    marginTop: 8,
  },
  playButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 3,
  },
  hint: {
    color: 'rgba(148,163,184,0.5)',
    fontSize: 13,
    marginTop: 16,
    letterSpacing: 0.5,
  },
  bestScoreWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    gap: 8,
  },
  bestScoreLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(148,163,184,0.4)',
    letterSpacing: 2,
  },
  bestScoreValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F87171',
  },

  // === Game Over ===
  gameOverTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#EF4444',
    letterSpacing: 3,
    marginBottom: 16,
  },
  finalScore: {
    fontSize: 64,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -2,
  },
  finalScoreLabel: {
    fontSize: 14,
    color: 'rgba(148,163,184,0.5)',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  newRecordBadge: {
    backgroundColor: 'rgba(239,68,68,0.15)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.25)',
  },
  newRecordText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F87171',
    letterSpacing: 2,
  },
});
