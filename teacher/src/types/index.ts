export type Subject = 'math' | 'physics' | 'chemistry';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionType = 'multiple' | 'truefalse' | 'formula';

export interface SubjectInfo {
  id: Subject;
  name: string;
  icon: string;
  chaptersCount: number;
  lessonsCount: number;
  description: string;
  color: string;
  lightColor: string;
  gradient: [string, string];
}

export interface Chapter {
  id: string;
  subject: Subject;
  number: number;
  title: string;
  description: string;
  topics: Topic[];
}

export interface Topic {
  id: string;
  title: string;
  readTimeMin: number;
  theory: string;
  keyFormula?: FormulaRef;
  example?: WorkedExample;
  funFact: string;
}

export interface FormulaRef {
  expression: string;
  variables: {symbol: string; meaning: string; unit?: string}[];
}

export interface WorkedExample {
  problem: string;
  steps: string[];
  answer: string;
}

export interface Formula {
  id: string;
  name: string;
  subject: Subject;
  category: string;
  expression: string;
  variables: {symbol: string; name: string; unit?: string}[];
  description: string;
  whenToUse: string;
  example?: {problem: string; solution: string};
  relatedIds: string[];
}

export interface QuizQuestion {
  id: string;
  subject: Subject;
  difficulty: Difficulty;
  type: QuestionType;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  type: 'lessons' | 'quizzes' | 'streak' | 'formulas' | 'perfect' | 'speed' | 'explorer';
}

export interface QuizScore {
  quizId: string;
  subject: Subject;
  score: number;
  total: number;
  date: number;
  difficulty: Difficulty;
}

export interface UserProgress {
  completedTopics: string[];
  quizScores: QuizScore[];
  viewedFormulas: string[];
  streakDays: number;
  lastActiveDate: string;
  bestQuizScore: number;
  unlockedAchievements: string[];
  lastLessonId?: string;
  lastSubject?: Subject;
}

export const DEFAULT_PROGRESS: UserProgress = {
  completedTopics: [],
  quizScores: [],
  viewedFormulas: [],
  streakDays: 0,
  lastActiveDate: '',
  bestQuizScore: 0,
  unlockedAchievements: [],
};
