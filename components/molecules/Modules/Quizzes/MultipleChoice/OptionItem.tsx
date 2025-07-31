import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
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
      "flex-row items-center rounded-xl border mx-1 overflow-hidden mb-3 bg-white shadow-sm",
      {
        "border-primary-500": isSelected,
        "border-gray-400": !isSelected,
      }
    )}
  >
    <View
      className={clsx("justify-center items-center px-5 py-3 mr-4", {
        "bg-primary-500": isSelected,
        "bg-gray-400": !isSelected,
      })}
    >
      <Text
        semibold
        center
        className={`text-white ${
          isContainMyanmarTextAndIos(label) ? "pt-2" : "pt-0"
        }`}
      >
        {label}
      </Text>
    </View>
    <Text semibold>{value}</Text>
  </TouchableOpacity>
);

export default OptionItem;
