import { Text } from "@/components/ui/text";
import { scaledSize } from "@/theme/scaling";
import { Image } from "expo-image";
import React from "react";
import {
  Dimensions,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

const DataNotFound = ({ style }: { style?: StyleProp<ViewStyle> }) => {
  return (
    <View style={[styles.container, style]}>
      <Image
        source={require("@/assets/images/ghost_404.gif")}
        style={{
          width: 150,
          height: 150,
        }}
      />
      <Text className="text-center mt-2 font-poppins-bold">Oops! There is nothing here</Text>
    </View>
  );
};

export default DataNotFound;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    height: Dimensions.get("screen").height - scaledSize(400),
  },
});
