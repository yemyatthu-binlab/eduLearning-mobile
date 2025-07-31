import { Blank, IScreenNavProp } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import AudioPlayer from "@/components/atoms/Lessons/AudioPlayer/AudioPlayer";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import RenderHTML, { TNode } from "react-native-render-html";

const CustomImageRenderer = ({ tnode }: { tnode: TNode }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [aspectRatio, setAspectRatio] = useState(1);

  const imageUri = tnode.attributes.src;

  useEffect(() => {
    if (imageUri) {
      setIsLoading(true);
      Image.getSize(
        imageUri,
        (width, height) => {
          setAspectRatio(width / height);
        },
        (error) => {
          console.error(`Failed to get image size for ${imageUri}:`, error);
          setAspectRatio(16 / 9);
        }
      );
    }
  }, [imageUri]);

  return (
    <View style={styles.imageContainer}>
      {isLoading && (
        <View style={[StyleSheet.absoluteFill, styles.loadingOverlay]}>
          <ActivityIndicator size="large" color="#cccccc" />
        </View>
      )}
      <Image
        source={{ uri: imageUri }}
        style={[styles.image, { aspectRatio }]}
        onLoad={() => setIsLoading(false)}
        resizeMode="contain"
      />
    </View>
  );
};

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
              tagsStyles={{
                p: { lineHeight: 28, fontFamily: "Poppins" },
                ol: { marginTop: 10 },
                li: { lineHeight: 28, marginTop: -5 },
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
