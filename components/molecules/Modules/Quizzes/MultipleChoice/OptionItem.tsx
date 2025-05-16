import { Text } from "@/components/ui/text";
import clsx from "clsx";
import React from "react";
import { TouchableOpacity, View } from "react-native";

interface OptionItemProps {
  label: string;
  value: string;
  isSelected: boolean;
  onPress: () => void;
}

const OptionItem = ({ label, value, isSelected, onPress }: OptionItemProps) => (
  <TouchableOpacity
    activeOpacity={0.6}
    onPress={onPress}
    className={clsx(
      "flex-row items-center rounded-2xl border mx-1 px-5 py-4 mb-3 bg-white shadow-sm",
      {
        "border-primary-500": isSelected,
        "border-gray-400": !isSelected,
      }
    )}
  >
    <View
      className={clsx(
        "w-[30px] h-[30px] justify-center items-center rounded-md mr-4",
        {
          "bg-primary-500": isSelected,
          "bg-gray-400": !isSelected,
        }
      )}
    >
      <Text semibold center className="text-white">
        {label}
      </Text>
    </View>
    <Text semibold>{value}</Text>
  </TouchableOpacity>
);

export default OptionItem;
