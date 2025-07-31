import { IDocument, IScreenNavProp } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import Pdf from "react-native-pdf";

function transformUrl(url: string): string {
  const [region, ...rest] = url.split("/");
  const bucket = rest.shift(); // "edu-learning"
  return `https://${bucket}.${region}/${rest.join("/")}`;
}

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
  const lesson = screenData?.[0];

  if (!screenData) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const originalUrl =
    "sgp1.digitaloceanspaces.com/edu-learning/production/screens/1751709211477-418709482.pdf";
  const transformedUrl = transformUrl(originalUrl);

  const uri = lesson?.filePath?.includes("https")
    ? lesson?.filePath
    : transformedUrl;

  const source = {
    uri: uri,
    cache: true,
  };

  return (
    <DrawerMenu>
      <View style={styles.container}>
        <View className="mx-8 mt-20 mb-4">
          <Text
            bold
            size="3xl"
            className={`${
              isContainMyanmarTextAndIos(lesson?.title || "") ? "pt-8" : "pt-2"
            }`}
          >
            {lesson?.title}
          </Text>
          {lesson?.desc && <Text className="pt-3">{lesson?.desc}</Text>}
        </View>
        <Pdf
          trustAllCerts={false}
          source={source}
          showsVerticalScrollIndicator={false}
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
