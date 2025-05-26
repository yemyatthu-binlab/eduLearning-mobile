import { courseModuleData } from "@/components/dummy";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Pressable, View } from "react-native";

type Props = {
  currentLessonid: number;
  disableShadow?: boolean;
};
const LessonBottomBar = ({ currentLessonid, disableShadow }: Props) => {
  return (
    <View
      className={`p-5 flex-row items-center bg-white ${
        disableShadow ? "shadow-none" : "shadow-sm"
      }`}
    >
      <Text center className="flex-1">
        {courseModuleData[currentLessonid].title}
      </Text>
      <Pressable
        className="bg-blue-500 rounded-full active:opacity-80"
        onPress={() => {
          router.push({
            pathname:
              courseModuleData[currentLessonid + 1]?.pathName ??
              "/(protected)/(home)",
          });
        }}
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
