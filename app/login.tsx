import { Button, ButtonText } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useAuth } from "@/context/AuthContext";
import React from "react";

const LoginScreen = () => {
  const { signIn } = useAuth();

  return (
    <VStack className="flex-1 justify-center items-center px-4 bg-white">
      <VStack className="flex-1 w-full justify-center items-center">
        <Image
          source={require("@/assets/images/login-logo.png")}
          alt="LoginLogo"
          className="h-40 w-4/5 rounded-xl"
        />
      </VStack>
      <VStack>
        <Text center size="lg" className="px-4 w-screen">
          EduLearning makes studying easier and smarter. Dive into bite-sized
          lessons, track your goals, and stay ahead—whether you're in class or
          on the go!
        </Text>
      </VStack>
      <VStack className="flex-1 w-full justify-center">
        <Button
          size="2xl"
          className="w-full rounded-2xl"
          onPress={() => {
            signIn("token");
          }}
        >
          <ButtonText size="lg" className="text-center">
            SignIn With Google
          </ButtonText>
        </Button>
      </VStack>
    </VStack>
  );
};

export default LoginScreen;
