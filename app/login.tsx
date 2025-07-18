import { Button, ButtonText } from "@/components/ui/button";
import {
  FormControl,
  FormControlError,
  FormControlErrorIcon,
  FormControlErrorText,
} from "@/components/ui/form-control";
import { Icon } from "@/components/ui/icon";
import { Input, InputField, InputSlot } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { VStack } from "@/components/ui/vstack";
import { useLogin } from "@/hooks/mutation/auth.mutation";
import loginSchema, { LoginFormData } from "@/schema/loginSchema";
import { useAuthStore } from "@/store/authStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { Image } from "expo-image";
import { AlertTriangle, EyeIcon, EyeOffIcon } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import colors from "tailwindcss/colors";

const LoginScreen = () => {
  const { signIn } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);

  const {
    mutate: login,
    data,
    isPending,
    error: apiError,
    isSuccess,
  } = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
  });

  useEffect(() => {
    if (isSuccess && data?.success) {
      signIn(data.token, data.data);
    }
  }, [isSuccess, data, signIn]);

  const onSubmit = (formData: LoginFormData) => {
    login(formData);
  };

  const handleState = () => {
    setShowPassword((showState) => !showState);
  };

  const serverErrorMessage = (apiError as any)?.response?.data?.message;

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      enableOnAndroid={true}
      extraScrollHeight={20}
    >
      <VStack className="flex-1 justify-center items-center px-6 bg-white -mt-[100] ">
        <VStack className="w-full justify-center items-center">
          <Image
            source={require("@/assets/images/login-logo.png")}
            style={{
              flex: 1,
              width: "100%",
              height: 160,
            }}
            contentFit="cover"
            cachePolicy="memory"
          />
        </VStack>

        <VStack space="md" className="w-full mt-5">
          <FormControl isInvalid={!!errors.username || !!apiError}>
            <Controller
              control={control}
              name="username"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input className="bg-white border-gray-300  rounded-lg data-[focus=true]:border-blue-400 h-[50] pl-2">
                  <InputField
                    placeholder="Username"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    autoCapitalize="none"
                  />
                </Input>
              )}
            />
            {errors.username && (
              <FormControlError>
                <FormControlErrorText>
                  {errors.username.message}
                </FormControlErrorText>
              </FormControlError>
            )}
          </FormControl>
          <FormControl isInvalid={!!errors.password || !!apiError}>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input className="bg-white border-gray-300  rounded-lg data-[focus=true]:border-blue-400 h-[50] mt-3  pl-2">
                  <InputField
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    className="data-[focus=true]:border-blue-500"
                    value={value}
                  />
                  <InputSlot className="pr-3">
                    <Pressable onPress={handleState}>
                      <Icon
                        as={showPassword ? EyeIcon : EyeOffIcon}
                        color={colors.gray[400]}
                      />
                    </Pressable>
                  </InputSlot>
                </Input>
              )}
            />
            {errors.password && (
              <FormControlError>
                <FormControlErrorText>
                  {errors.password.message}
                </FormControlErrorText>
              </FormControlError>
            )}
          </FormControl>
          {apiError && (
            <FormControl isInvalid={!!apiError}>
              <FormControlError>
                <FormControlErrorIcon as={AlertTriangle} size="sm" />
                <FormControlErrorText>
                  {serverErrorMessage || "An unexpected error occurred."}
                </FormControlErrorText>
              </FormControlError>
            </FormControl>
          )}
        </VStack>
        <VStack className="w-full pt-4 mt-3">
          <Button
            size="xl"
            className="w-full rounded-lg bg-blue-600 h-[50]"
            onPress={handleSubmit(onSubmit)}
            disabled={isPending}
          >
            {isPending ? (
              <Spinner color="white" />
            ) : (
              <ButtonText size="lg" className="text-center font-bold">
                Sign In
              </ButtonText>
            )}
          </Button>
        </VStack>
      </VStack>
    </KeyboardAwareScrollView>
  );
};

export default LoginScreen;
