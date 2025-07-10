import images from "@/theme/images";
import { scaledSize } from "@/theme/scaling";
import React from "react";
import {
  Dimensions,
  Image,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

const DataNotFound = ({ style }: { style?: StyleProp<ViewStyle> }) => {
  return (
    <View style={[styles.container, style]}>
      <Image
        source={images.empty}
        style={{
          width: scaledSize(230),
          height: scaledSize(230),
        }}
      />
    </View>
  );
};

export default DataNotFound;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    height: Dimensions.get("screen").height - scaledSize(200),
  },
});
