import { ThemedText } from "@/components/ThemedText";
import React from "react";
import { Pressable } from "react-native";

type Props = {
  name: string;
};
const LetterAvatar = ({ name }: Props) => {
  return (
    <Pressable
      className="bg-purple-500 w-[40] h-[40] rounded-full justify-center items-center active:opacity-80"
      onPress={() => {}}
    >
      <ThemedText
        lightColor="#fff"
        className="text-center font-bold"
        type="defaultSemiBold"
      >
        {name.charAt(0)}
      </ThemedText>
    </Pressable>
  );
};

export default LetterAvatar;
