import { IDocument, IScreenNavProp } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import Pdf from "react-native-pdf";



const DocumentScreen = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: {
  screenData?: IDocument[];
} & IScreenNavProp) => {
  const { id } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const lesson = screenData?.[0]

  if (!screenData) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const source = {
    uri: lesson?.filePath,
    cache: true,
  };

  return (
    <DrawerMenu>
      <View style={styles.container}>
        <View className="mx-8 mt-20 mb-4">
          <Text bold size="3xl">
            {lesson?.title}
          </Text>
          {lesson?.desc && <Text className="pt-3">{lesson?.desc}</Text>}
        </View>
        <Pdf
          trustAllCerts={false}
          source={source}
          onLoadComplete={(numberOfPages, filePath) => {
            console.log(`Number of pages: ${numberOfPages}`);
          }}
          onError={(error) => {
            console.error("PDF Error:", error);
          }}
          style={[styles.pdf, { width }]}
        />
      </View>
      <LessonBottomBar
        onPressNext={onNext}
        title={nextScreenTitle}
        isLastScreen={isLastScreen}
        disableShadow
      />
    </DrawerMenu>
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
  },
  pdf: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
});

export default DocumentScreen;
