import { Blank, IScreenNavProp } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import AudioPlayer from "@/components/atoms/Lessons/AudioPlayer/AudioPlayer";
import CustomImageRenderer from "@/components/molecules/Lessons/CustomImageRenderer/CustomImageRenderer";
import CustomSpanRenderer from "@/components/molecules/Lessons/CustomSpanRenderer/CustomSpanRenderer";
import CustomTableRenderer from "@/components/molecules/Lessons/CustomTableRenderer/CustomTableRenderer";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import React, { useMemo } from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import RenderHTML from "react-native-render-html";

const BlankScreen = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: { screenData?: Blank[] } & IScreenNavProp) => {
  const { width } = useWindowDimensions();
  const screenContent = screenData?.[0];

  const { audioUri, cleanHtml } = useMemo(() => {
    const rawHtml = screenContent?.desc || "";
    const audioTagRegex = /<audio.*?src=["'](.*?)["'].*?>.*?<\/audio>/;
    const match = rawHtml.match(audioTagRegex);

    if (match && match[1]) {
      const uri = match[1];
      const cleaned = rawHtml.replace(audioTagRegex, "");
      return { audioUri: uri, cleanHtml: cleaned };
    }

    return { audioUri: undefined, cleanHtml: rawHtml };
  }, [screenContent?.desc]);

  const renderers = {
    img: CustomImageRenderer,
    table: CustomTableRenderer,
    span: CustomSpanRenderer,
  };

  const baseStyle = {
    color: "#333",
    fontFamily: "Poppins",
  };

  if (!screenContent) {
    return (
      <DrawerMenu>
        <View className="flex-1 justify-center items-center">
          <Text>Loading content...</Text>
        </View>
      </DrawerMenu>
    );
  }

  const source = {
    html: cleanHtml,
  };

  return (
    <DrawerMenu>
      <View className="flex-1">
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text
            bold
            size="3xl"
            className={`mb-4  ${
              isContainMyanmarTextAndIos(screenContent.title) ? "pt-8" : "pt-2"
            }`}
          >
            {screenContent.title}
          </Text>

          <View className="mb-8">
            {audioUri && <AudioPlayer audioUri={audioUri} />}
          </View>

          <View className="mx-1">
            <RenderHTML
              contentWidth={width - 64}
              source={source}
              renderers={renderers}
              baseStyle={baseStyle}
              tagsStyles={{
                p: { lineHeight: 28 },
                ol: { marginTop: 10 },
                li: { lineHeight: 28, marginTop: -5 },
                h2: { fontSize: 18 },
                em: { fontStyle: "italic" },
                b: { fontWeight: "bold" },
                strong: { fontWeight: "bold" },
                s: { textDecorationLine: "line-through" },
                ul: { listStyleType: "none",marginTop:5 },
              }}
            />
          </View>
        </ScrollView>

        <LessonBottomBar
          onPressNext={onNext}
          title={nextScreenTitle}
          isLastScreen={isLastScreen}
          disableShadow
        />
      </View>
    </DrawerMenu>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: 80,
    paddingHorizontal: 32,
    paddingBottom: 24,
  },
  imageContainer: {
    width: "100%",
    marginTop: 20,
    marginBottom: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
  loadingOverlay: {
    backgroundColor: "#fafafa",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: undefined,
  },
});

export default BlankScreen;
