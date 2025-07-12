import { useVerifyToken } from "@/hooks/queries/auth.queries";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  user: EduLearning.User | null;
  token: string | null;
  isLoading: boolean;
  signIn: (token: string, userData: EduLearning.User) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<EduLearning.User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Start with loading true

  useEffect(() => {
    const loadToken = async () => {
      try {
        const storedToken = await AsyncStorage.getItem("token");
        if (storedToken) {
          setToken(storedToken);
        }
      } catch (e) {
        console.error("Failed to load token from storage", e);
      } finally {
        setIsLoading(false);
      }
    };

    loadToken();
  }, []);

  const {
    data: verifiedUserData,
    isError,
    isLoading: isVerifying,
  } = useVerifyToken({
    enabled: !isLoading && token !== null,
  });

  useEffect(() => {
    if (!isVerifying) {
      if (verifiedUserData?.success) {
        setUser(verifiedUserData.data);
      } else if (isError) {
        signOut();
      }
    }
  }, [verifiedUserData, isVerifying, isError]);

  const signIn = async (newToken: string, userData: EduLearning.User) => {
    try {
      setIsLoading(true);
      await AsyncStorage.setItem("token", newToken);
      setToken(newToken);
      setUser(userData);
    } catch (e) {
      console.error("Failed to save token", e);
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await AsyncStorage.removeItem("token");
      setToken(null);
      setUser(null);
    } catch (e) {
      console.error("Failed to remove token", e);
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    user,
    token,
    isLoading: isLoading || isVerifying,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
