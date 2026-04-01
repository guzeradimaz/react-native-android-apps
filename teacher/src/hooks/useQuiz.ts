import {useState, useCallback, useMemo} from 'react';
import {QuizQuestion} from '@/types';

interface AnswerRecord {
  questionId: string;
  selectedIndex: number;
  correct: boolean;
}

export function useQuiz(questions: QuizQuestion[]) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const totalQuestions = questions.length;

  const currentQuestion: QuizQuestion | undefined = useMemo(
    () => questions[currentIndex],
    [questions, currentIndex],
  );

  const answerQuestion = useCallback(
    (selectedIndex: number) => {
      if (showResult || isFinished || !currentQuestion) {
        return;
      }

      const correct = selectedIndex === currentQuestion.correctIndex;
      setSelectedAnswer(selectedIndex);
      setShowResult(true);

      if (correct) {
        setScore(prev => prev + 1);
      }

      setAnswers(prev => [
        ...prev,
        {
          questionId: currentQuestion.id,
          selectedIndex,
          correct,
        },
      ]);
    },
    [showResult, isFinished, currentQuestion],
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex + 1 >= totalQuestions) {
      setIsFinished(true);
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  }, [currentIndex, totalQuestions]);

  const getResults = useCallback(() => {
    const total = answers.length;
    const percentage = total > 0 ? score / total : 0;
    return {
      score,
      total,
      percentage,
      answers,
    };
  }, [score, answers]);

  return {
    currentQuestion,
    currentIndex,
    totalQuestions,
    score,
    answers,
    isFinished,
    answerQuestion,
    nextQuestion,
    getResults,
    selectedAnswer,
    showResult,
  };
}
