import { HStack } from "@/components/ui/hstack";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, Pressable, View } from "react-native";
import LetterAvatar from "../../../atoms/Home/LetterAvatar/LetterAvatar";

type HeaderBarProps = {
  hasHomeIcon?: boolean;
  padding?: string;
};
const HeaderBar = ({ hasHomeIcon, padding }: HeaderBarProps) => {
  return (
    <View className={`flex-row items-center bg-primary-shade-1 ${padding}`}>
      <View className="flex-1">
        <HStack className="items-center gap-4">
          <Image
            source={{
              uri: "https://static.ecoach.com/uploads/unit/107843/tile/2303628/45404fdb93b6c54fc182ebf007e466e58321cbde.jpeg",
            }}
            className="bg-red-500 w-[40] h-[40] rounded-full"
          />
          {hasHomeIcon && (
            <Pressable onPress={() => router.dismissTo("/")}>
              <Ionicons name="home" size={20} color={"#FFFFFF"} />
            </Pressable>
          )}
        </HStack>
      </View>
      <View className="flex-row items-center">
        {/* <Pressable className="active:opacity-80">
          <CertificateIcon fill={colors.gray[400]} width={30} height={30} />
        </Pressable>
        <Pressable className="active:opacity-80 relative">
          <NotificationIcon fill={colors.gray[400]} width={27} height={27} />
          {true && (
            <View className="bg-red-600 w-3 h-3 rounded-full absolute -top-[2] right-[2]" />
          )}
        </Pressable> */}
        <LetterAvatar name="Test User" />
      </View>
    </View>
  );
};

export default HeaderBar;
