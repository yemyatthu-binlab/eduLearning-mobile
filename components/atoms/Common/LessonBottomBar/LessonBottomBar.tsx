import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, View } from "react-native";

type Props = {
  onPressNext: () => void;
  title: string;
  isLastScreen: boolean;
  disableShadow?: boolean;
};

const LessonBottomBar = ({
  onPressNext,
  title,
  isLastScreen,
  disableShadow,
}: Props) => {
  return (
    <View
      className={`p-5 flex-row items-center bg-white ${
        disableShadow ? "shadow-none" : "shadow-sm"
      }`}
    >
      <Text center className="flex-1 font-semibold">
        {isLastScreen ? "End of Course" : title}
      </Text>
      <Pressable
        className="bg-blue-500 rounded-full active:opacity-80"
        onPress={onPressNext}
      >
        <Ionicons
          name="arrow-forward-outline"
          className="p-2"
          size={20}
          color={"#fff"}
        />
      </Pressable>
    </View>
  );
};

export default LessonBottomBar;
