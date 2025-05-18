import { Image } from "expo-image";
import React from "react";
import { View } from "react-native";

const AppLoading = () => {
  return (
    <View className="flex-1 items-center justify-center">
      {/* <Image
        source={require("@/assets/images/loading.gif")}
        className="w-[120] h-[120] bg-white"
      /> */}
      <Image
        source={require("@/assets/images/loading.gif")}
        style={{
          width: 120,
          height: 100,
        }}
        contentFit="cover"
        cachePolicy="memory"
      />
    </View>
  );
};

export default AppLoading;
