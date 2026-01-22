// src/navigation/types.ts
import { NavigatorScreenParams } from '@react-navigation/native';
// Define the types for the root stack navigator
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  MatchModal: { matchId: string };
  ProfileDetail: { userId: string; isAnonymous?: boolean };
};

// Define the types for the authentication stack navigator
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  VerifyEmail: { email: string };
};
// Define the types for the main tab navigator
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
