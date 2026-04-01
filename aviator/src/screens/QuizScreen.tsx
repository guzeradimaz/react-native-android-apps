import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {quizQuestions, QuizQuestion} from '../data/quiz';
import {useAppState} from '../hooks/useAppState';
import {colors, spacing} from '../theme';

const QUESTIONS_PER_ROUND = 10;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Phase = 'start' | 'question' | 'result' | 'summary';

export default function QuizScreen() {
  const {state, dispatch} = useAppState();
  const dark = state.settings.darkMode;
  const insets = useSafeAreaInsets();

  const [phase, setPhase] = useState<Phase>('start');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const bg = dark ? '#0F172A' : '#F1F5F9';
  const cardBg = dark ? 'rgba(30,41,59,0.7)' : '#FFFFFF';
  const textColor = dark ? '#FFFFFF' : '#0F172A';

  const startQuiz = useCallback(() => {
    const shuffled = shuffle(quizQuestions).slice(0, QUESTIONS_PER_ROUND);
    setQuestions(shuffled);
    setCurrentIdx(0);
    setSelected(null);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setPhase('question');
  }, []);

  const selectAnswer = useCallback(
    (idx: number) => {
      if (selected !== null) return;
      setSelected(idx);
      const isCorrect = idx === questions[currentIdx].correct;
      if (isCorrect) {
        setCorrectCount(c => c + 1);
        setStreak(s => {
          const ns = s + 1;
          setBestStreak(b => Math.max(b, ns));
          return ns;
        });
      } else {
        setStreak(0);
      }
      setPhase('result');
    },
    [selected, questions, currentIdx],
  );

  const nextQuestion = useCallback(() => {
    if (currentIdx + 1 >= questions.length) {
      setPhase('summary');
      dispatch({type: 'QUIZ_COMPLETE', score: correctCount, streak: bestStreak});
    } else {
      setCurrentIdx(i => i + 1);
      setSelected(null);
      setPhase('question');
    }
  }, [currentIdx, questions, correctCount, bestStreak, dispatch]);

  // Start screen
  if (phase === 'start') {
    return (
      <View style={[styles.container, styles.center, {backgroundColor: bg, paddingTop: insets.top}]}>
        <View style={styles.startIcon}>
          <Icon name="head-question" size={36} color="#EF4444" />
        </View>
        <Text style={[styles.startTitle, {color: textColor}]}>Aviation Quiz</Text>
        <Text style={styles.startDesc}>{QUESTIONS_PER_ROUND} questions about aviation</Text>
        {state.stats.quizBestScore > 0 && (
          <View style={styles.bestBadge}>
            <Text style={styles.bestBadgeText}>Best: {state.stats.quizBestScore}/{QUESTIONS_PER_ROUND}</Text>
          </View>
        )}
        <TouchableOpacity style={styles.primaryBtn} onPress={startQuiz}>
          <Text style={styles.primaryBtnText}>START</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Summary
  if (phase === 'summary') {
    return (
      <View style={[styles.container, styles.center, {backgroundColor: bg, paddingTop: insets.top}]}>
        <View style={[styles.resultCircle, {borderColor: correctCount >= 7 ? '#10B981' : correctCount >= 4 ? '#FBBF24' : '#EF4444'}]}>
          <Text style={[styles.resultScore, {color: textColor}]}>{correctCount}</Text>
          <Text style={styles.resultOf}>/{QUESTIONS_PER_ROUND}</Text>
        </View>
        <Text style={[styles.resultTitle, {color: textColor}]}>
          {correctCount === QUESTIONS_PER_ROUND ? 'Perfect!' : correctCount >= 7 ? 'Great!' : 'Keep trying!'}
        </Text>
        <Text style={styles.resultSub}>Best Streak: {bestStreak}</Text>
        <TouchableOpacity style={styles.primaryBtn} onPress={startQuiz}>
          <Text style={styles.primaryBtnText}>TRY AGAIN</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const q = questions[currentIdx];

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: bg}]}
      contentContainerStyle={[styles.qContent, {paddingTop: insets.top + 16, paddingBottom: insets.bottom + 100}]}>
      {/* Progress header */}
      <View style={styles.progressRow}>
        <Text style={styles.progressText}>
          {currentIdx + 1} / {questions.length}
        </Text>
        <View style={styles.correctBadge}>
          <Icon name="check" size={14} color="#10B981" />
          <Text style={styles.correctText}>{correctCount}</Text>
        </View>
      </View>

      {/* Progress bar */}
      <View style={[styles.progressBar, {backgroundColor: dark ? 'rgba(255,255,255,0.06)' : '#E2E8F0'}]}>
        <View
          style={[
            styles.progressFill,
            {width: `${((currentIdx + (phase === 'result' ? 1 : 0)) / questions.length) * 100}%`},
          ]}
        />
      </View>

      {/* Question */}
      <Text style={[styles.questionText, {color: textColor}]}>{q?.question}</Text>

      {/* Options */}
      {q?.options.map((opt, idx) => {
        let optBg = cardBg;
        let borderColor = dark ? 'rgba(255,255,255,0.06)' : '#E2E8F0';
        let letterBg = dark ? 'rgba(255,255,255,0.06)' : '#F1F5F9';
        let letterColor = '#94A3B8';

        if (phase === 'result' && selected !== null) {
          if (idx === q.correct) {
            optBg = 'rgba(16,185,129,0.1)';
            borderColor = '#10B981';
            letterBg = 'rgba(16,185,129,0.15)';
            letterColor = '#10B981';
          } else if (idx === selected && idx !== q.correct) {
            optBg = 'rgba(239,68,68,0.1)';
            borderColor = '#EF4444';
            letterBg = 'rgba(239,68,68,0.15)';
            letterColor = '#EF4444';
          }
        }

        return (
          <TouchableOpacity
            key={idx}
            style={[styles.option, {backgroundColor: optBg, borderColor}]}
            onPress={() => selectAnswer(idx)}
            disabled={phase === 'result'}
            activeOpacity={0.7}>
            <View style={[styles.optLetter, {backgroundColor: letterBg}]}>
              <Text style={[styles.optLetterText, {color: letterColor}]}>
                {String.fromCharCode(65 + idx)}
              </Text>
            </View>
            <Text style={[styles.optText, {color: dark ? '#E2E8F0' : '#1E293B'}]}>{opt}</Text>
          </TouchableOpacity>
        );
      })}

      {/* Explanation */}
      {phase === 'result' && q && (
        <View style={[styles.explanationCard, {backgroundColor: cardBg}]}>
          <Text style={styles.explanationText}>{q.explanation}</Text>
          <TouchableOpacity style={styles.nextBtn} onPress={nextQuestion}>
            <Text style={styles.nextBtnText}>
              {currentIdx + 1 >= questions.length ? 'RESULTS' : 'NEXT'}
            </Text>
            <Icon name="arrow-right" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  center: {justifyContent: 'center', alignItems: 'center', padding: 32},
  startIcon: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: 'rgba(239,68,68,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  startTitle: {fontSize: 28, fontWeight: '800', marginBottom: 6},
  startDesc: {fontSize: 15, color: '#94A3B8', marginBottom: 12},
  bestBadge: {
    backgroundColor: 'rgba(239,68,68,0.1)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 10,
    marginBottom: 8,
  },
  bestBadgeText: {color: '#EF4444', fontSize: 14, fontWeight: '600'},
  primaryBtn: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 44,
    paddingVertical: 14,
    borderRadius: 18,
    marginTop: 20,
    ...Platform.select({
      ios: {shadowColor: '#EF4444', shadowOffset: {width: 0, height: 4}, shadowOpacity: 0.3, shadowRadius: 8},
      android: {elevation: 6},
    }),
  },
  primaryBtnText: {color: '#FFFFFF', fontSize: 16, fontWeight: '700', letterSpacing: 2},
  resultCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  resultScore: {fontSize: 44, fontWeight: '800'},
  resultOf: {fontSize: 16, color: '#94A3B8', marginTop: -4},
  resultTitle: {fontSize: 24, fontWeight: '700', marginBottom: 6},
  resultSub: {fontSize: 15, color: '#94A3B8'},
  qContent: {padding: 20},
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressText: {fontSize: 14, fontWeight: '600', color: '#94A3B8'},
  correctBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(16,185,129,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  correctText: {fontSize: 14, fontWeight: '700', color: '#10B981'},
  progressBar: {height: 4, borderRadius: 2, marginBottom: 24},
  progressFill: {height: 4, borderRadius: 2, backgroundColor: '#EF4444'},
  questionText: {fontSize: 20, fontWeight: '700', lineHeight: 28, marginBottom: 20},
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    marginBottom: 10,
  },
  optLetter: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  optLetterText: {fontSize: 14, fontWeight: '700'},
  optText: {fontSize: 15, flex: 1, lineHeight: 21},
  explanationCard: {
    marginTop: 16,
    padding: 18,
    borderRadius: 18,
  },
  explanationText: {fontSize: 14, color: '#94A3B8', lineHeight: 21, marginBottom: 16},
  nextBtn: {
    backgroundColor: '#0F2440',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  nextBtnText: {color: '#FFFFFF', fontWeight: '700', fontSize: 15, letterSpacing: 1},
});
