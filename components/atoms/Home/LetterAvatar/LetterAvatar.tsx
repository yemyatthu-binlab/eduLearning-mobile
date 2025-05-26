import { ThemedText } from "@/components/ThemedText";
import React from "react";
import { View } from "react-native";

type Props = {
  name: string;
  customClassName?: string;
};
const LetterAvatar = ({ name, customClassName }: Props) => {
  return (
    <View
      className={`bg-primary-500 rounded-full w-[40] h-[40] items-center justify-center ${customClassName}`}
    >
      <ThemedText
        lightColor="#fff"
        className="text-center font-bold"
        type="defaultSemiBold"
      >
        {name.charAt(0)}
      </ThemedText>
    </View>
  );
};

export default LetterAvatar;
