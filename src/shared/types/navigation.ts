import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthNavigationParamList = {
  Login: undefined;
};

export type HomeStackParamList = {
  HomeScreen: undefined;
};

export type PlannerStackParamList = {
  PlannerScreen: undefined;
};

export type ExploreStackParamList = {
  ExploreScreen: undefined;
};

export type SettingsStackParamList = {
  SettingsScreen: undefined;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  PlannerTab: NavigatorScreenParams<PlannerStackParamList>;
  QuickAdd: undefined;
  ExploreTab: NavigatorScreenParams<ExploreStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};

export type RootNavigationParamList = {
  Auth: NavigatorScreenParams<AuthNavigationParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};
