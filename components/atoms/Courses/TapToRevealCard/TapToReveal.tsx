import { TapToReveal } from "@/components/dummy";
import { Text } from "@/components/ui/text";
import React from "react";
import { Image, ImageSourcePropType, Pressable } from "react-native";

const TapToRevealCard = ({
  item,
  totalLength,
  index,
  onPress,
}: {
  item: TapToReveal;
  index: number;
  totalLength: number;
  onPress: () => void;
}) => {
  return (
    <Pressable
      className={`items-center justify-center bg-white rounded-xl active:opacity-90 flex-1 my-1 ${
        index % 2 == 0 ? "mr-2 " : "ml-2"
      }`}
      onPress={onPress}
    >
      <Image
        source={item.imageUrl as ImageSourcePropType}
        className="w-32 h-32 rounded-xl bg-slate-50 my-4"
      />
      <Text className="font-pyidaungsu text-lg text-center pb-2">
        {item.title}
      </Text>
    </Pressable>
  );
};

export default TapToRevealCard;
