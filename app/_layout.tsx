// app/_layout.tsx

import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { Spinner } from "@/components/ui/spinner";
import "@/global.css";
import { useVerifyToken } from "@/hooks/queries/auth.queries"; // Keep your verification hook
import { useAuthStore } from "@/store/authStore"; // Import your new Zustand store
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { View } from "react-native";
import "react-native-reanimated";

if (__DEV__) {
  import("../ReactotronConfig");
}

const queryClient = new QueryClient();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Poppins: require("@/assets/fonts/Poppins-Regular.ttf"),
    PoppinsMedium: require("@/assets/fonts/Poppins-Medium.ttf"),
    PoppinsSemibold: require("@/assets/fonts/Poppins-SemiBold.ttf"),
    PoppinsBold: require("@/assets/fonts/Poppins-Bold.ttf"),
    Pyidaungsu: require("../assets/fonts/Pyidaungsu.ttf"),
    "Pyidaungsu-Bold": require("../assets/fonts/Pyidaungsu-Bold.ttf"),
  });

  // Rehydrate the store on app start
  useEffect(() => {
    useAuthStore.persist.rehydrate();
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <GluestackUIProvider mode="light">
        <Layout />
      </GluestackUIProvider>
    </QueryClientProvider>
  );
}

const Layout = () => {
  // Get state and actions from the Zustand store
  const { user, token, isLoading, signOut, revalidateUser, setIsLoading } =
    useAuthStore();

  const segments = useSegments();
  const router = useRouter();

  const { data: verifiedUserData, isError } = useVerifyToken({
    enabled: !!token,
  });

  useEffect(() => {
    if (token && verifiedUserData) {
      if (verifiedUserData.success) {
        revalidateUser(verifiedUserData.data);
      } else {
        signOut();
      }
      setIsLoading(false);
    } else if (isError) {
      signOut();
      setIsLoading(false);
    } else if (!token) {
      setIsLoading(false);
    }
  }, [verifiedUserData, isError, token]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const inAuthGroup = segments[0] === "(protected)";

    if (user && !inAuthGroup) {
      router.replace("/");
    } else if (!user && inAuthGroup) {
      router.replace("/login");
    }
  }, [user, isLoading, segments, router]);

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Spinner size="large" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="(protected)" />
      </Stack>
    </>
  );
};
