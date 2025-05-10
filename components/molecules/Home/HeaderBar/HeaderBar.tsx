import { CertificateIcon, NotificationIcon } from "@/icon/Home/home.icon";
import React from "react";
import { Image, Pressable, View } from "react-native";
import colors from "tailwindcss/colors";
import LetterAvatar from "../../../atoms/Home/LetterAvatar/LetterAvatar";

const HeaderBar = () => {
  return (
    <View className=" flex-row mx-4 items-center mb-2">
      <View className="flex-1">
        <Image
          source={{
            uri: "https://static.ecoach.com/uploads/unit/107843/tile/2303628/45404fdb93b6c54fc182ebf007e466e58321cbde.jpeg",
          }}
          className="bg-red-500 w-[40] h-[40] rounded-full"
        ></Image>
      </View>
      <View className="flex-row items-center gap-3">
        <Pressable className="active:opacity-80">
          <CertificateIcon fill={colors.gray[400]} width={30} height={30} />
        </Pressable>
        <Pressable className="active:opacity-80 relative">
          <NotificationIcon fill={colors.gray[400]} width={27} height={27} />
          {true && (
            <View className="bg-red-600 w-3 h-3 rounded-full absolute -top-[2] right-[2]" />
          )}
        </Pressable>
        <LetterAvatar name="Test User" />
      </View>
    </View>
  );
};

export default HeaderBar;
