import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Pressable } from "react-native";
import colors from "tailwindcss/colors";

type CustomHeaderProps = {
  title?: string;
  showBack?: boolean;
  headerLeft?: React.ReactNode;
  rightComponent?: React.ReactNode;
};

const CustomHeader = ({
  title,
  showBack = false,
  headerLeft,
  rightComponent,
}: CustomHeaderProps) => {
  return (
    <HStack className="bg-white py-6 justify-between items-center border-b border-b-slate-400">
      <HStack className="absolute left-4">
        {showBack ? (
          <Pressable onPress={() => router.back} className="pr-2">
            <Ionicons
              name="chevron-back-circle"
              size={34}
              color={colors.gray["800"]}
            />
          </Pressable>
        ) : (
          headerLeft
        )}
      </HStack>

      <Text size="xl" semibold center className="flex-1" numberOfLines={1}>
        {title}
      </Text>

      {rightComponent ? (
        <HStack className="justify-end absolute">{rightComponent}</HStack>
      ) : (
        <HStack className="w-4 absolute" />
      )}
    </HStack>
  );
};

export default CustomHeader;
