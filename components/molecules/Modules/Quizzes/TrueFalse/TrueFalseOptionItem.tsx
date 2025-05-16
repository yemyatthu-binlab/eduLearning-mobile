import { Text } from "@/components/ui/text";
import clsx from "clsx";
import React from "react";
import { TouchableOpacity } from "react-native";

interface TureFalseOptionItemProps {
  value: string;
  isSelected: boolean;
  onPress: () => void;
}

const TureFalseOptionItem = ({
  value,
  isSelected,
  onPress,
}: TureFalseOptionItemProps) => (
  <TouchableOpacity
    activeOpacity={0.6}
    onPress={onPress}
    className={clsx(
      "flex-row items-center rounded-2xl border mx-1 px-5 py-4 mb-3 shadow-sm",
      {
        "border-primary-shade-1 bg-primary-500": isSelected,
        "border-gray-400 bg-white": !isSelected,
      }
    )}
  >
    <Text
      semibold
      center
      size="lg"
      className={clsx("text-black", { "text-white": isSelected })}
    >
      {value.toUpperCase()}
    </Text>
  </TouchableOpacity>
);

export default TureFalseOptionItem;
