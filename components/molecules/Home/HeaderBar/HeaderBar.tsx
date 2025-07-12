import { HStack } from "@/components/ui/hstack";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, Pressable, View } from "react-native";
import HeaderMenu from "../HeaderMenu/HeaderMenu";

type HeaderBarProps = {
  hasHomeIcon?: boolean;
  padding?: string;
  isFromHomeScreen?: boolean;
};
const HeaderBar = ({
  hasHomeIcon,
  padding,
  isFromHomeScreen,
}: HeaderBarProps) => {
  return (
    <View className={`flex-row items-center bg-white ${padding}`}>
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
              <Ionicons name="home" size={20} color={"#000"} />
            </Pressable>
          )}
        </HStack>
      </View>
      {isFromHomeScreen && (
        <View className="flex-row items-center">
          <HeaderMenu />
        </View>
      )}
    </View>
  );
};

export default HeaderBar;
