import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Crush, CrushStatus } from '../shared/types';
import { useAuthStore } from './authStore';

// 1. DÉFINIS L'INTERFACE CrushState
interface CrushStoreState {
  crushes: Map<string, Crush>;
  receivedCrushes: string[];
  matches: string[];
  dailyCrushLimit: number;
  crushCountToday: number;
  lastCrushResetDate: string | null;
}

// 2. DÉFINIS L'INTERFACE CrushActions
interface CrushActions {
  addCrush: (targetUserId: string) => boolean;
  removeCrush: (fromUserId: string) => void;
  checkForMatches: () => void;
  canAddCrush: (targetUserId: string) => { canAdd: boolean; reason?: string };
  resetDailyCrushCount: () => void;
}

//Define the initial state of the crush store
const initialState: CrushStoreState = {
  crushes: new Map(),
  receivedCrushes: [],
  matches: [],
  dailyCrushLimit: 5,
  crushCountToday: 0,
  lastCrushResetDate: new Date().toISOString(),
};

// 3. FONCTION UTILITAIRE : Vérifie si c'est un nouveau jour
const isNewDay = (lastDate: string | null): boolean => {
  if (!lastDate) return true;
  const today = new Date().toISOString().split('T')[0];
  return lastDate.split('T')[0] !== today;
};

export const useCrushStore = create<CrushStoreState & CrushActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Action: Vérifier si on peut envoyer un crush
      canAddCrush: (targetUserId: string) => {
        const state = get();
        const { user } = useAuthStore.getState();
        if (targetUserId === user?.id) {
          return { canAdd: false, reason: 'You cannot crush on yourself.' };
        }
        if (state.crushes.has(targetUserId)) {
          return {
            canAdd: false,
            reason: 'You have already crushed on this user.',
          };
        }
        if (state.crushCountToday >= state.dailyCrushLimit) {
          return {
            canAdd: false,
            reason: 'You have reached your daily crush limit.',
          };
        }
        if (state.matches.includes(targetUserId)) {
          return {
            canAdd: false,
            reason: 'You are already matched with this user.',
          };
        }

        return { canAdd: true };
      },

      // Action: Envoyer un crush
      addCrush: (targetUserId: string) => {
        const { canAdd, reason } = get().canAddCrush(targetUserId);
        if (!canAdd) throw new Error(reason || "Impossible d'envoyer un crush");

        // Vérifie si on doit réinitialiser le compteur quotidien
        const state = get();
        if (isNewDay(state.lastCrushResetDate)) {
          set({
            crushCountToday: 0,
            lastCrushResetDate: new Date().toDateString(),
          });
        }

        // Crée le nouvel objet Crush
        const newCrush: Crush = {
          id: `crush-${Date.now()}`,
          userId: 'current-user-id', // À remplacer avec l'ID de l'utilisateur connecté
          targetUserId: targetUserId,
          status: 'pending',
          createdAt: new Date(),
        };

        // Met à jour l'état
        set(store => {
          const newCrushes = new Map(store.crushes);
          newCrushes.set(targetUserId, newCrush);

          return {
            crushes: newCrushes,
            crushCountToday: store.crushCountToday + 1,
          };
        });

        // Vérifie si c'est un match (l'utilisateur nous a déjà crushé)
        const isMatch = get().receivedCrushes.includes(targetUserId);
        if (isMatch) {
          // Crée le match
          set(store => ({
            matches: [...store.matches, targetUserId],
            receivedCrushes: store.receivedCrushes.filter(
              id => id !== targetUserId,
            ),
          }));

          // Met à jour le statut du crush
          const updatedCrush = {
            ...newCrush,
            status: 'matched' as CrushStatus,
          };
          set(store => {
            const updatedCrushes = new Map(store.crushes);
            updatedCrushes.set(targetUserId, updatedCrush);
            return { crushes: updatedCrushes };
          });

          console.log(`🎉 MATCH avec ${targetUserId}!`);
          return true; // C'est un match!
        }

        console.log(`Crush envoyé à ${targetUserId}`);
        return false; // Pas de match (pour l'instant)
      },

      // Action: Recevoir un crush
      receiveCrush: (fromUserId: string) => {
        // Vérifie d'abord si c'est un match (on a déjà crushé cette personne)
        const state = get();
        const isMatch = state.crushes.has(fromUserId);

        if (isMatch) {
          // C'EST UN MATCH !
          set({
            matches: [...state.matches, fromUserId],
          });

          // Met à jour le statut du crush existant
          const existingCrush = state.crushes.get(fromUserId);
          if (existingCrush) {
            const updatedCrush = {
              ...existingCrush,
              status: 'matched' as CrushStatus,
            };
            set(store => {
              const updatedCrushes = new Map(store.crushes);
              updatedCrushes.set(fromUserId, updatedCrush);
              return { crushes: updatedCrushes };
            });
          }

          console.log(`🎉 MATCH mutuel avec ${fromUserId}!`);
        } else {
          // Juste un crush reçu
          set({
            receivedCrushes: [...state.receivedCrushes, fromUserId],
          });
          console.log(`Crush reçu de ${fromUserId}`);
        }
      },

      // Action: Supprimer un crush
      removeCrush: (crushId: string) => {
        set(state => {
          const newCrushes = new Map(state.crushes);
          // Trouve et supprime le crush par son ID
          for (const [userId, crush] of newCrushes.entries()) {
            if (crush.id === crushId) {
              newCrushes.delete(userId);
              break;
            }
          }
          return { crushes: newCrushes };
        });
      },

      // Action: Réinitialiser le compteur quotidien
      resetDailyCrushCount: () => {
        set({
          crushCountToday: 0,
          lastCrushResetDate: new Date().toDateString(),
        });
      },

      // Action: Vérifier les matchs (à appeler périodiquement)
      checkForMatches: () => {
        const state = get();
        // Vérifie chaque crush reçu pour voir si on l'a aussi crushé
        state.receivedCrushes.forEach(fromUserId => {
          if (
            state.crushes.has(fromUserId) &&
            !state.matches.includes(fromUserId)
          ) {
            // Match découvert !
            set({
              matches: [...state.matches, fromUserId],
              receivedCrushes: state.receivedCrushes.filter(
                id => id !== fromUserId,
              ),
            });
            console.log(`Nouveau match découvert avec ${fromUserId}!`);
          }
        });
      },
    }),
    {
      name: 'crush-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Persiste tout sauf les données temporaires
      partialize: state => ({
        crushes: Array.from(state.crushes.entries()),
        receivedCrushes: state.receivedCrushes,
        matches: state.matches,
        lastCrushResetDate: state.lastCrushResetDate,
      }),
      // Convertit la Map depuis/vers un tableau pour la sérialisation
      onRehydrateStorage: () => state => {
        if (state) {
          state.crushes = new Map(state.crushes);
        }
      },
    },
  ),
);
