import { ThemedText } from "@/components/ThemedText";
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
        ></Image>
      </View>
      <View className="flex-1 justify-center pb-1">
        <ThemedText type="title" className="text-wrap" style={{ fontSize: 30 }}>
          Learning for the future 💪
        </ThemedText>
      </View>
    </View>
  );
};

export default HeaderTitle;
