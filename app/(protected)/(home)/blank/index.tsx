import { Blank, IScreenNavProp } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import React, { useMemo, useState } from "react";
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
  const { width } = useWindowDimensions();
  const [isLoading, setIsLoading] = useState(true);

  const imageProps = tnode.attributes;

  const imageStyle = useMemo(() => {
    const style: { width?: number; height?: number; aspectRatio?: number } = {};
    const htmlStyles = imageProps.style || "";

    const widthMatch = htmlStyles.match(/width:\s*(\d+)px/);
    const heightMatch = htmlStyles.match(/height:\s*(\d+)px/);

    const parsedWidth = widthMatch ? parseInt(widthMatch[1], 10) : null;
    const parsedHeight = heightMatch ? parseInt(heightMatch[1], 10) : null;

    if (parsedWidth) {
      style.width = Math.min(parsedWidth, width - 32);
    }

    if (parsedHeight) {
      style.height = parsedHeight;
    } else if (style.width) {
      style.aspectRatio = 16 / 9;
    }

    return style;
  }, [imageProps.style, width]);

  return (
    <View style={[styles.imageContainer, imageStyle]}>
      {isLoading && (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: "#fafafa" }]}>
          <ActivityIndicator size="large" color="#cccccc" className="mt-12" />
        </View>
      )}
      <Image
        source={{ uri: imageProps.src }}
        style={styles.image}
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
}: { screenData: Blank[] } & IScreenNavProp) => {
  const { width } = useWindowDimensions();
  const screenContent = screenData[0];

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
    html: screenContent.desc,
  };

  return (
    <DrawerMenu>
      <View className="flex-1">
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text bold size="3xl" className="mb-4">
            {screenContent.title}
          </Text>

          <RenderHTML
            contentWidth={width}
            source={source}
            renderers={renderers}
          />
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
    backgroundColor: "#fff",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    marginTop: 30,
    marginBottom: 30,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});

export default BlankScreen;
