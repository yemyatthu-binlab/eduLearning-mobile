import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AuthState {
  user: EduLearning.User | null;
  token: string | null;
  isLoading: boolean;
  signIn: (token: string, user: EduLearning.User) => void;
  signOut: () => void;
  setIsLoading: (loading: boolean) => void;
  revalidateUser: (user: EduLearning.User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: true,

      // Actions
      signIn: (token, user) => {
        set({ token, user, isLoading: false });
      },
      signOut: () => {
        console.log("signout trigger::");
        set({ token: null, user: null, isLoading: false });
      },
      setIsLoading: (loading) => {
        set({ isLoading: loading });
      },
      revalidateUser: (user) => {
        set({ user });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ token: state.token }),
    }
  )
);
