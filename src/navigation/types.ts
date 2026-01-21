import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  MatchModal: { userId: string };
  ProfileDetail: { userId: string; isAnonymous?: boolean };
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  verifyEmail: { email: string };
};

export type MainTabParamList = {
  Discovery: undefined;
  MyCrushes: undefined;
  Matches: undefined;
  Profile: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
