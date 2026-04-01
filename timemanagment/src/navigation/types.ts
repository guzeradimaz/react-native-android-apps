import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  AddTaskModal: undefined;
  SessionCompleteModal: {
    sessionId: string;
    xpEarned: number;
    coinsEarned: number;
    completionPercentage: number;
    treeType: string;
    newAchievements: string[];
  };
  TreePreviewModal: { treeId: string };
};

export type MainTabParamList = {
  Forest: undefined;
  Focus: { taskId?: string } | undefined;
  Tasks: NavigatorScreenParams<TasksStackParamList> | undefined;
  Stats: undefined;
  Shop: NavigatorScreenParams<ShopStackParamList> | undefined;
};

export type TasksStackParamList = {
  TaskList: undefined;
  TaskDetail: { taskId: string };
};

export type ShopStackParamList = {
  ShopMain: undefined;
  Achievements: undefined;
  Settings: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, T>,
    NativeStackScreenProps<RootStackParamList>
  >;

export type TasksStackScreenProps<T extends keyof TasksStackParamList> =
  NativeStackScreenProps<TasksStackParamList, T>;

export type ShopStackScreenProps<T extends keyof ShopStackParamList> =
  NativeStackScreenProps<ShopStackParamList, T>;
