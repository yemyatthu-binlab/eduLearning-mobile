import PageHeader from "@/components/atoms/Common/PageHeader/PageHeader";
import { SafeScreen } from "@/components/template";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Text } from "@/components/ui/text";
import { UploadIcon } from "@/icon/Home/home.icon";
import schema from "@/schema/profileSchema";
import { Ionicons } from "@expo/vector-icons";
import { yupResolver } from "@hookform/resolvers/yup";
import clsx from "clsx";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Image, Pressable, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import colors from "tailwindcss/colors";

type Props = {
  isDrawerOpen: boolean;
  setIsDrawerOpen: (val: boolean) => void;
};

const EditProfile = ({ isDrawerOpen, setIsDrawerOpen }: Props) => {
  const [profileImage, setProfileImage] = useState("");
  const [pwVisibility, setPwVissibility] = useState({
    oldPassword: false,
    newPassword: false,
    repeatPassword: false,
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      currentPassword: "",
      newPassword: "",
      repeatPassword: "",
    },
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: any) => {};

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Permission to access media library is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  return (
    <SafeScreen>
      <PageHeader
        title={"Update profile"}
        leftCustomComponent={
          <Pressable
            className="w-10 h-10 items-center justify-center rounded-full active:opacity-70"
            onPress={() => {
              router.back();
            }}
          >
            <Ionicons
              name="chevron-back-outline"
              size={25}
              color={"#000"}
              className="rounded-full"
            />
          </Pressable>
        }
        hideUnderline
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 10 }}
      >
        <View className="items-center mt-5">
          <Pressable
            onPress={pickImage}
            className="bg-gray-200 w-[130] h-[130] rounded-full items-center justify-center active:opacity-90"
          >
            {profileImage ? (
              <Image
                source={{ uri: profileImage }}
                className="w-[130] h-[130] rounded-full"
              />
            ) : (
              <View className="bg-gray-200 w-[105] h-[105] rounded-full items-center justify-center border border-gray-300">
                <UploadIcon width={50} height={50} fill={"#9ca3af"} />
              </View>
            )}
          </Pressable>
        </View>

        <Text bold size="xl" className="text-center mt-5">
          Test 001
        </Text>

        <Controller
          name="firstName"
          control={control}
          render={({ field }) => (
            <Input
              size="xl"
              className={clsx(
                "bg-slate-50 border-slate-300  rounded-xl data-[focus=true]:border-slate-200 h-[60] p-2 mt-5"
              )}
            >
              <InputField
                {...field}
                value={field.value}
                onChangeText={(value) => field.onChange(value)}
                type="text"
                className="text-base"
                placeholder="First Name"
              />
              <View className="absolute top-1 right-0 w-full">
                <Text size="xs" className="text-gray-500">
                  First Name
                </Text>
              </View>
            </Input>
          )}
        />
        {errors.firstName && (
          <Text size="sm" className="text-red-500 ml-2">
            {errors.firstName.message}
          </Text>
        )}

        <Controller
          name="lastName"
          control={control}
          render={({ field }) => (
            <Input
              size="xl"
              className={clsx(
                "bg-slate-50 border-slate-300   rounded-xl data-[focus=true]:border-slate-200 h-[60] p-2 mt-5"
              )}
            >
              <InputField
                {...field}
                type="text"
                value={field.value}
                onChangeText={(value) => field.onChange(value)}
                className="text-base"
                placeholder="Last Name"
              />
              <View className="absolute top-1 right-0 w-full">
                <Text size="xs" className="text-gray-500">
                  Last Name
                </Text>
              </View>
            </Input>
          )}
        />
        {errors.lastName && (
          <Text size="sm" className="text-red-500 ml-2">
            {errors.lastName.message}
          </Text>
        )}

        <Controller
          name="username"
          control={control}
          render={({ field }) => (
            <Input
              size="xl"
              className={clsx(
                "bg-slate-50 border-slate-300   rounded-xl data-[focus=true]:border-slate-200 h-[60] p-2 mt-5"
              )}
            >
              <InputField
                {...field}
                type="text"
                className="text-base"
                value={field.value}
                onChangeText={(value) => field.onChange(value)}
                placeholder="Username"
              />
              <View className="absolute top-1 right-0 w-full">
                <Text size="xs" className="text-gray-500">
                  Username
                </Text>
              </View>
            </Input>
          )}
        />
        {errors.username && (
          <Text size="sm" className="text-red-500 ml-2">
            {errors.username.message}
          </Text>
        )}

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input
              size="xl"
              className={clsx(
                "bg-slate-50 border-slate-300  rounded-xl data-[focus=true]:border-slate-200 h-[60] p-2 mt-5"
              )}
            >
              <InputField
                {...field}
                type="text"
                className="text-base"
                value={field.value}
                onChangeText={(value) => field.onChange(value)}
                placeholder="Email Address"
              />
              <View className="absolute top-1 right-0 w-full">
                <Text size="xs" className="text-gray-500">
                  Email Address
                </Text>
              </View>
            </Input>
          )}
        />
        {errors.email && (
          <Text size="sm" className="text-red-500 ml-2">
            {errors.email.message}
          </Text>
        )}

        <View className="mt-5 flex-row items-center justify-between">
          <Text bold className="flex-1">
            Receive notifications via email
          </Text>
          <Switch
            size="md"
            isDisabled={false}
            trackColor={{
              false: colors.neutral[300],
              true: colors.green[500],
            }}
            thumbColor={colors.neutral[50]}
            ios_backgroundColor={colors.neutral[300]}
          />
        </View>
        <Text bold className="flex-1 mt-10">
          Change password
        </Text>
        <Controller
          name="currentPassword"
          control={control}
          render={({ field }) => (
            <Input
              size="xl"
              className={clsx(
                "bg-slate-50 border-slate-300   rounded-xl data-[focus=true]:border-slate-200 h-[60] p-2 mt-5"
              )}
            >
              <InputField
                {...field}
                className="text-base"
                placeholder="Current password"
                value={field.value}
                secureTextEntry={!pwVisibility.oldPassword}
                onChangeText={(value) => field.onChange(value)}
              />
              <InputSlot
                className="pr-3"
                onPress={() => {
                  setPwVissibility((prev) => ({
                    ...prev,
                    oldPassword: !prev.oldPassword,
                  }));
                }}
              >
                <InputIcon
                  as={pwVisibility.oldPassword ? EyeOffIcon : EyeIcon}
                />
              </InputSlot>
              <View className="absolute top-1 right-0 w-full">
                <Text size="xs" className="text-gray-500">
                  Current password
                </Text>
              </View>
            </Input>
          )}
        />
        {errors.currentPassword && (
          <Text size="sm" className="text-red-500 ml-2">
            {errors.currentPassword.message}
          </Text>
        )}

        <Controller
          name="newPassword"
          control={control}
          render={({ field }) => (
            <Input
              size="xl"
              className={clsx(
                "bg-slate-50 border-slate-300   rounded-xl data-[focus=true]:border-slate-200 h-[60] p-2 mt-5"
              )}
            >
              <InputField
                {...field}
                secureTextEntry={!pwVisibility.newPassword}
                className="text-base"
                placeholder="New password"
                value={field.value}
                onChangeText={(value) => field.onChange(value)}
              />
              <InputSlot
                className="pr-3"
                onPress={() => {
                  setPwVissibility((prev) => ({
                    ...prev,
                    newPassword: !prev.newPassword,
                  }));
                }}
              >
                <InputIcon as={EyeIcon} />
              </InputSlot>
              <View className="absolute top-1 right-0 w-full">
                <Text size="xs" className="text-gray-500">
                  New password
                </Text>
              </View>
            </Input>
          )}
        />
        {errors.newPassword && (
          <Text size="sm" className="text-red-500 ml-2">
            {errors.newPassword.message}
          </Text>
        )}

        <Controller
          name="repeatPassword"
          control={control}
          render={({ field }) => (
            <Input
              size="xl"
              className={clsx(
                "bg-slate-50 border-slate-300   rounded-xl data-[focus=true]:border-slate-200 h-[60] p-2 mt-5"
              )}
            >
              <InputField
                {...field}
                className="text-base"
                placeholder="Repeat new password"
                value={field.value}
                secureTextEntry={!pwVisibility.repeatPassword}
                onChangeText={(value) => field.onChange(value)}
              />
              <InputSlot
                className="pr-3"
                onPress={() => {
                  setPwVissibility((prev) => ({
                    ...prev,
                    repeatPassword: !prev.repeatPassword,
                  }));
                }}
              >
                <InputIcon as={EyeIcon} />
              </InputSlot>
              <View className="absolute top-1 right-0 w-full">
                <Text size="xs" className="text-gray-500">
                  Repeat new password
                </Text>
              </View>
            </Input>
          )}
        />
        {errors.repeatPassword && (
          <Text size="sm" className="text-red-500 ml-2">
            {errors.repeatPassword.message}
          </Text>
        )}
      </KeyboardAwareScrollView>

      <View className="py-5 w-full bg-white px-4 z-10 flex-row justify-end">
        <Pressable
          className="bg-gray-200 py-2 px-3 rounded-xl active:opacity-90"
          onPress={handleSubmit(onSubmit)}
        >
          <Text size="sm">Save changes</Text>
        </Pressable>
      </View>
    </SafeScreen>
  );
};

export default EditProfile;
