import {useState, useCallback, useMemo} from 'react';
import {animals} from '@/data/animals';
import {shuffle} from '@/utils/formatters';
import {QuizQuestion} from '@/types';

function generateQuestions(count: number): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  const shuffled = shuffle(animals);

  for (let i = 0; i < Math.min(count, shuffled.length); i++) {
    const animal = shuffled[i];
    const mode = i % 3 === 0 ? 'emoji' : i % 3 === 1 ? 'description' : 'truefalse';
    const others = animals.filter(a => a.id !== animal.id);
    const wrongOptions = shuffle(others).slice(0, 3);

    if (mode === 'emoji') {
      const options = shuffle([
        animal.name,
        ...wrongOptions.map(a => a.name),
      ]);
      questions.push({
        id: i,
        mode: 'emoji',
        question: `Which animal is behind this emoji?\n\n${animal.emoji}`,
        options,
        correct: options.indexOf(animal.name),
        explanation: animal.description,
        animalId: animal.id,
      });
    } else if (mode === 'description') {
      const fact =
        animal.funFacts[Math.floor(Math.random() * animal.funFacts.length)];
      const options = shuffle([
        animal.name,
        ...wrongOptions.map(a => a.name),
      ]);
      questions.push({
        id: i,
        mode: 'description',
        question: `Which animal is this about?\n\n"${fact}"`,
        options,
        correct: options.indexOf(animal.name),
        explanation: `This is the ${animal.name}.`,
        animalId: animal.id,
      });
    } else {
      const isTrue = Math.random() > 0.5;
      let statement: string;
      if (isTrue) {
        statement = `The ${animal.name} can reach speeds of up to ${animal.stats.speedKmh} km/h.`;
      } else {
        const fakeSpeed = animal.stats.speedKmh * (Math.random() > 0.5 ? 3 : 0.1);
        statement = `The ${animal.name} can reach speeds of up to ${Math.round(fakeSpeed)} km/h.`;
      }
      questions.push({
        id: i,
        mode: 'truefalse',
        question: statement,
        options: ['True', 'False'],
        correct: isTrue ? 0 : 1,
        explanation: `The ${animal.name} reaches speeds of up to ${animal.stats.speedKmh} km/h.`,
        animalId: animal.id,
      });
    }
  }

  return questions;
}

export function useQuiz(questionCount: number = 10) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [answered, setAnswered] = useState<number | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex] ?? null;

  const startQuiz = useCallback(() => {
    const q = generateQuestions(questionCount);
    setQuestions(q);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setAnswered(null);
    setIsActive(true);
    setIsFinished(false);
  }, [questionCount]);

  const answerQuestion = useCallback(
    (optionIndex: number) => {
      if (answered !== null || !currentQuestion) return;
      setAnswered(optionIndex);
      if (optionIndex === currentQuestion.correct) {
        setScore(prev => prev + 1);
        setStreak(prev => {
          const newStreak = prev + 1;
          setBestStreak(best => Math.max(best, newStreak));
          return newStreak;
        });
      } else {
        setStreak(0);
      }
    },
    [answered, currentQuestion],
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex + 1 >= questions.length) {
      setIsActive(false);
      setIsFinished(true);
    } else {
      setCurrentIndex(prev => prev + 1);
      setAnswered(null);
    }
  }, [currentIndex, questions.length]);

  const reset = useCallback(() => {
    setQuestions([]);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setAnswered(null);
    setIsActive(false);
    setIsFinished(false);
  }, []);

  return {
    currentQuestion,
    currentIndex,
    totalQuestions: questions.length,
    score,
    streak,
    bestStreak,
    answered,
    isActive,
    isFinished,
    startQuiz,
    answerQuestion,
    nextQuestion,
    reset,
  };
}
