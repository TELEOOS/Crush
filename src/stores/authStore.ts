import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Gender, User } from '../shared/types/index';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

interface AuthActions {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updated: Partial<User>) => void;
  resetError: () => void;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      ...initialState,
      login: async (email: string, password: string) => {
        set({ loading: true, error: null });
        try {
          // Simulate API call
          await new Promise((resolve: any) => setTimeout(resolve, 1000));
          if (!email || !password) {
            throw new Error('Invalid credentials');
          }
          const mockUser: User = {
            id: 'user-' + Date.now(),
            name: email.split('@')[0], // Utilise la partie avant @ comme nom
            email: email,
            age: 25,
            gender: 'male' as Gender,
            avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
            bio: 'Nouvel utilisateur de Crush Alert!',
          };
          set({
            user: mockUser,
            token: 'mock-jwt-token',
            isAuthenticated: true,
            loading: false,
          });
        } catch (error: any) {
          set({
            error: error instanceof Error ? error.message : 'An error occurred',
            loading: false,
          });
          throw error;
        }
      },
      logout: () => {
        set({ ...initialState });
        AsyncStorage.removeItem('auth-storage');
      },
      updateProfile: async (updated: Partial<User>) => {
        const { user } = get();
        if (!user) throw new Error('No user logged in');
        set({ loading: true, error: null });
        try {
          // Simulate API call
          await new Promise((resolve: any) => setTimeout(resolve, 1000));
          const updatedUser = { ...user, ...updated };
          set({ user: updatedUser, loading: false });
        } catch (error: any) {
          set({ loading: false });
          throw error;
        }
      },
      resetError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'auth-storage', // Clé de stockage
      storage: createJSONStorage(() => AsyncStorage), // Utilise AsyncStorage
      // Persiste seulement ces champs
      partialize: state => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
