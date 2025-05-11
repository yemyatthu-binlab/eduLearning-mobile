import { Text } from "@/components/ui/text";
import React from "react";
import { Image, View } from "react-native";

const HeaderTitle = () => {
  return (
    <View className="bg-[#ebe5de] w-full h-[190] flex-row px-5 justify-center items-end pb-6">
      <View className="bg-white w-[70] h-[70] rounded-xl mr-5 items-center justify-center">
        <Image
          source={{
            uri: "https://static.ecoach.com/uploads/client/11729/global/2de08786bbb366d3659e3ea6a18a35773445c0d3.png",
          }}
          className="w-full h-[55] rounded-3xl px-1"
        />
      </View>
      <View className="flex-1 justify-center pb-1">
        <Text bold size="2xl">
          Learning for the future 💪
        </Text>
      </View>
    </View>
  );
};

export default HeaderTitle;
