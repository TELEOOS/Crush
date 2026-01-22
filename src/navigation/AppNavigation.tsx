import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';
import DiscoveryScreen from '../features/discovery/screens/DiscoveryScreen';
import { Icon } from '@tabler/icons-react-native';
// Import des types
import type {
  RootStackParamList,
  MainTabParamList,
  AuthStackParamList,
} from './types';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();

// // Écrans temporaires
// const DiscoveryScreen = () => (
//   <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//     <Text>Découverte 🔍</Text>
//   </View>
// );

const MyCrushesScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Mes Crushs 💖</Text>
  </View>
);

const MatchesScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Matches 💘</Text>
  </View>
);

const ProfileScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Profil 👤</Text>
  </View>
);

const LoginScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Connexion 🔐</Text>
  </View>
);

const RegisterScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Inscription 📝</Text>
  </View>
);

// Navigateur d'authentification
const AuthNavigator = () => (
  <AuthStack.Navigator screenOptions={{ headerShown: false }}>
    <AuthStack.Screen name="Login" component={LoginScreen} />
    <AuthStack.Screen name="Register" component={RegisterScreen} />
  </AuthStack.Navigator>
);

// Navigateur principal (tabs)
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      tabBarStyle: { backgroundColor: '#1a1a1a' },
      tabBarActiveTintColor: '#FF4757',
      tabBarInactiveTintColor: '#666',
      headerShown: false,
    }}
  >
    <Tab.Screen
      name="Discovery"
      component={DiscoveryScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Icon name="magnify" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="MyCrushes"
      component={MyCrushesScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Icon name="heart-outline" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Matches"
      component={MatchesScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Icon name="fire" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Icon name="account-outline" size={size} color={color} />
        ),
      }}
    />
  </Tab.Navigator>
);

// Navigateur principal
const AppNavigator = () => {
  const isAuthenticated = true; // Temporaire - on changera plus tard

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!isAuthenticated ? (
            <Stack.Screen name="Auth" component={AuthNavigator} />
          ) : (
            <>
              <Stack.Screen name="Main" component={MainTabs} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default AppNavigator;
