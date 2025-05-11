import { secureStorage } from "@/utils/secureStorage";
import { SplashScreen, useRouter } from "expo-router";
import React, { createContext, useContext, useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

interface AuthContextType {
  isAuthenticated: boolean;
  isReady: boolean;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isReady, setIsReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const token = await secureStorage.getToken();
      setIsAuthenticated(!!token);
    } catch (error) {
      console.log("🚀 ~ checkAuthState ~ error:", error);
      setIsAuthenticated(false);
    }
    setIsReady(true);
  };

  const signIn = async (token: string) => {
    await secureStorage.saveToken(token);
    setIsAuthenticated(true);
    router.replace("/");
  };

  const signOut = async () => {
    await secureStorage.removeToken();
    setIsAuthenticated(false);
    router.replace("/login");
  };

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isReady,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
