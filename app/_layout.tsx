import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { AuthProvider } from "@/context/AuthContext";
import "@/global.css";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Pyidaungsu: require("../assets/fonts/Pyidaungsu.ttf"),
    "Pyidaungsu-Bold": require("../assets/fonts/Pyidaungsu-Bold.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GluestackUIProvider mode="light">
      <AuthProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(protected)" />
          <Stack.Screen name="login" />
        </Stack>
      </AuthProvider>
    </GluestackUIProvider>
  );
}
