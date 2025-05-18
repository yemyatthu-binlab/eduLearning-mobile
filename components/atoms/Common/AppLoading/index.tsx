import React from "react";
import { Image, View } from "react-native";

const AppLoading = () => {
  return (
    <View className="flex-1 items-center justify-center">
      <Image
        source={require("@/assets/images/loading.gif")}
        className="w-[120] h-[120] bg-white"
      />
    </View>
  );
};

export default AppLoading;
