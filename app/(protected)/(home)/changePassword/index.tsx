// src/app/(protected)/change-password.tsx

import PageHeader from "@/components/atoms/Common/PageHeader/PageHeader";
import { SafeScreen } from "@/components/template";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import {
  Toast,
  ToastDescription,
  ToastTitle,
  useToast,
} from "@/components/ui/toast";
import { useChangePassword } from "@/hooks/mutation/auth.mutation";
import changePasswordSchema, {
  ChangePasswordSchemaType,
} from "@/schema/profileSchema";
import { useAuthStore } from "@/store/authStore";

import { Ionicons } from "@expo/vector-icons";
import { yupResolver } from "@hookform/resolvers/yup";
import { router } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Pressable, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const ChangePassword = () => {
  const user = useAuthStore((state) => state.user);
  const userId = user?.id;

  const [pwVisibility, setPwVissibility] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const toast = useToast();
  const changePasswordMutation = useChangePassword();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordSchemaType>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    resolver: yupResolver(changePasswordSchema),
  });

  const onSubmit = (data: ChangePasswordSchemaType) => {
    if (!userId || userId === "YOUR_USER_ID_HERE") {
      Alert.alert("Error", "Could not find user session. Please log in again.");
      return;
    }

    changePasswordMutation.mutate(
      { ...data, userId },
      {
        onSuccess: (response) => {
          toast.show({
            placement: "top",
            render: ({ id }) => (
              <Toast nativeID={id} action="success" variant="outline">
                <ToastTitle>Success</ToastTitle>
                <ToastDescription>{response.message}</ToastDescription>
              </Toast>
            ),
          });
          router.push("/(protected)/(home)");
        },
        onError: (error: any) => {
          const errorMessage =
            error.response?.data?.message || "An unexpected error occurred.";
          toast.show({
            placement: "top",
            render: ({ id }) => (
              <Toast nativeID={id} variant="outline" action="error">
                <ToastTitle>Error</ToastTitle>
                <ToastDescription>{errorMessage}</ToastDescription>
              </Toast>
            ),
          });
        },
      }
    );
  };

  return (
    <SafeScreen>
      <PageHeader
        title={"Change password"}
        leftCustomComponent={
          <Pressable
            className="w-10 h-10 items-center justify-center rounded-full active:opacity-70"
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back-outline" size={25} color={"#000"} />
          </Pressable>
        }
        hideUnderline
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 10 }}
      >
        {/* Current Password Input */}
        <Controller
          name="currentPassword"
          control={control}
          render={({ field }) => (
            <Input
              size="xl"
              className="bg-slate-50 border-slate-300 rounded-xl data-[focus=true]:border-slate-200 h-[60] p-2 mt-5"
            >
              <InputField
                {...field}
                className="text-base"
                placeholder="Current password"
                secureTextEntry={!pwVisibility.currentPassword}
                // 👇 **ADD THIS LINE**
                onChangeText={field.onChange}
              />
              <InputSlot
                className="pr-3"
                onPress={() =>
                  setPwVissibility((p) => ({
                    ...p,
                    currentPassword: !p.currentPassword,
                  }))
                }
              >
                <InputIcon
                  as={pwVisibility.currentPassword ? EyeOffIcon : EyeIcon}
                />
              </InputSlot>
            </Input>
          )}
        />
        {errors.currentPassword && (
          <Text size="sm" className="text-red-500 ml-2 mt-1">
            {errors.currentPassword.message}
          </Text>
        )}

        {/* New Password Input */}
        <Controller
          name="newPassword"
          control={control}
          render={({ field }) => (
            <Input
              size="xl"
              className="bg-slate-50 border-slate-300 rounded-xl data-[focus=true]:border-slate-200 h-[60] p-2 mt-5"
            >
              <InputField
                {...field}
                secureTextEntry={!pwVisibility.newPassword}
                className="text-base"
                placeholder="New password"
                // 👇 **ADD THIS LINE**
                onChangeText={field.onChange}
              />
              <InputSlot
                className="pr-3"
                onPress={() =>
                  setPwVissibility((p) => ({
                    ...p,
                    newPassword: !p.newPassword,
                  }))
                }
              >
                <InputIcon
                  as={pwVisibility.newPassword ? EyeOffIcon : EyeIcon}
                />
              </InputSlot>
            </Input>
          )}
        />
        {errors.newPassword && (
          <Text size="sm" className="text-red-500 ml-2 mt-1">
            {errors.newPassword.message}
          </Text>
        )}

        {/* Confirm Password Input */}
        <Controller
          name="confirmPassword"
          control={control}
          render={({ field }) => (
            <Input
              size="xl"
              className="bg-slate-50 border-slate-300 rounded-xl data-[focus=true]:border-slate-200 h-[60] p-2 mt-5"
            >
              <InputField
                {...field}
                className="text-base"
                placeholder="Confirm new password"
                secureTextEntry={!pwVisibility.confirmPassword}
                // 👇 **ADD THIS LINE**
                onChangeText={field.onChange}
              />
              <InputSlot
                className="pr-3"
                onPress={() =>
                  setPwVissibility((p) => ({
                    ...p,
                    confirmPassword: !p.confirmPassword,
                  }))
                }
              >
                <InputIcon
                  as={pwVisibility.confirmPassword ? EyeOffIcon : EyeIcon}
                />
              </InputSlot>
            </Input>
          )}
        />
        {errors.confirmPassword && (
          <Text size="sm" className="text-red-500 ml-2 mt-1">
            {errors.confirmPassword.message}
          </Text>
        )}
      </KeyboardAwareScrollView>

      {/* Submit Button */}
      <View className="py-5 w-full bg-white px-4 z-10 flex-row justify-end">
        <Pressable
          className="bg-gray-800 py-3 px-5 rounded-xl active:opacity-80 disabled:opacity-50"
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          <Text size="sm" className="text-white font-semibold">
            {isSubmitting ? "Saving..." : "Save Changes"}
          </Text>
        </Pressable>
      </View>
    </SafeScreen>
  );
};

export default ChangePassword;
