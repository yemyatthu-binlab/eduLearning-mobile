import { Text } from "@/components/ui/text";
import clsx from "clsx";
import React from "react";
import { Pressable } from "react-native";

type TrueFalseOptionItemProps = {
  value: boolean;
  selected: boolean;
  onPress: () => void;
};

const TrueFalseOptionItem = ({
  value,
  selected,
  onPress,
}: TrueFalseOptionItemProps) => {
  console.log("🚀 ~ value:", value);
  return (
    <Pressable
      onPress={onPress}
      className={clsx(
        "rounded-2xl border mx-1 px-5 py-4 mb-3 shadow-sm",
        selected
          ? "border-primary-shade-1 bg-primary-500"
          : "border-gray-400 bg-white"
      )}
    >
      <Text
        semibold
        center
        size="lg"
        className={clsx(selected ? "text-white" : "text-black")}
      >
        {value ? "True" : "False"}
      </Text>
    </Pressable>
  );
};

export default TrueFalseOptionItem;
