import { getDatabase, onValue, ref } from "firebase/database";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { zustandStorage } from "@/lib/storage";

export type UserProfile = {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  userId: string;
  photoURL: string | null;
  signupDate: number;
};

export type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
};

type AuthState = {
  profile: UserProfile | null;
  user: AuthUser | null;
  isLoading: boolean;

  setUser: (user: AuthUser | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  subscribe: (uid: string) => () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      profile: null,
      isLoading: true,

      setUser: (user) => set({ user }),
      setIsLoading: (isLoading) => set({ isLoading }),
      subscribe: (uid) => {
        set({ profile: null, isLoading: true });

        const unsubscribe = onValue(
          ref(getDatabase(), `users/${uid}`),
          (snapshot) => set({ profile: snapshot.val(), isLoading: false }),
          (error) => {
            console.error(error);
            set({ isLoading: false });
          },
        );

        return () => {
          unsubscribe();
          set({ profile: null, isLoading: true });
        };
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => zustandStorage),
      partialize: (state) => ({
        user: state.user,
      }),
    },
  ),
);
