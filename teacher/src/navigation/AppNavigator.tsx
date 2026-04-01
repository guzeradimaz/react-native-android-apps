import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {CustomTabBar} from '@/components/layout/CustomTabBar';
import {colors} from '@/theme';

import {ExploreScreen} from '@/screens/explore/ExploreScreen';
import {LessonsScreen} from '@/screens/lessons/LessonsScreen';
import {ChapterScreen} from '@/screens/lessons/ChapterScreen';
import {TopicDetailScreen} from '@/screens/lessons/TopicDetailScreen';
import {FormulasScreen} from '@/screens/formulas/FormulasScreen';
import {FormulaDetailScreen} from '@/screens/formulas/FormulaDetailScreen';
import {QuizScreen} from '@/screens/quiz/QuizScreen';
import {QuizPlayScreen} from '@/screens/quiz/QuizPlayScreen';
import {QuizResultScreen} from '@/screens/quiz/QuizResultScreen';
import {ProfileScreen} from '@/screens/profile/ProfileScreen';

export type LessonsStackParamList = {
  LessonsList: undefined;
  Chapter: {chapterId: string; subject: string};
  TopicDetail: {topicId: string; chapterId: string; subject: string};
};

export type FormulasStackParamList = {
  FormulasList: undefined;
  FormulaDetail: {formulaId: string};
};

export type QuizStackParamList = {
  QuizHome: undefined;
  QuizPlay: {
    subject?: string;
    difficulty: string;
    mode: 'normal' | 'lightning';
  };
  QuizResult: {
    score: number;
    total: number;
    subject: string;
    answers: {questionId: string; selectedIndex: number; correct: boolean}[];
  };
};

const Tab = createBottomTabNavigator();
const LessonsStack = createNativeStackNavigator<LessonsStackParamList>();
const FormulasStack = createNativeStackNavigator<FormulasStackParamList>();
const QuizStack = createNativeStackNavigator<QuizStackParamList>();

const screenOptions = {
  headerShown: false,
  contentStyle: {backgroundColor: colors.background},
};

function LessonsNavigator() {
  return (
    <LessonsStack.Navigator screenOptions={screenOptions}>
      <LessonsStack.Screen name="LessonsList" component={LessonsScreen} />
      <LessonsStack.Screen name="Chapter" component={ChapterScreen} />
      <LessonsStack.Screen name="TopicDetail" component={TopicDetailScreen} />
    </LessonsStack.Navigator>
  );
}

function FormulasNavigator() {
  return (
    <FormulasStack.Navigator screenOptions={screenOptions}>
      <FormulasStack.Screen name="FormulasList" component={FormulasScreen} />
      <FormulasStack.Screen name="FormulaDetail" component={FormulaDetailScreen} />
    </FormulasStack.Navigator>
  );
}

function QuizNavigator() {
  return (
    <QuizStack.Navigator screenOptions={screenOptions}>
      <QuizStack.Screen name="QuizHome" component={QuizScreen} />
      <QuizStack.Screen name="QuizPlay" component={QuizPlayScreen} />
      <QuizStack.Screen name="QuizResult" component={QuizResultScreen} />
    </QuizStack.Navigator>
  );
}

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={{headerShown: false}}>
        <Tab.Screen name="Explore" component={ExploreScreen} />
        <Tab.Screen name="Lessons" component={LessonsNavigator} />
        <Tab.Screen name="Formulas" component={FormulasNavigator} />
        <Tab.Screen name="Quiz" component={QuizNavigator} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
