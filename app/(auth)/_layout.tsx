import { useAuth } from "@/context/AuthContext";
import { router, Slot } from "expo-router";
import { useEffect } from "react";

export default function AuthLayout() {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(home)");
    }
  }, [isAuthenticated]);

  return <Slot />;
}
