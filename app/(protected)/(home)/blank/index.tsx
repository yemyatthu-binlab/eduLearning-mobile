import { Blank, IScreenNavProp } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import React, { useEffect, useState } from "react";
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
          // Log any errors and fall back to a default aspect ratio.
          console.error(`Failed to get image size for ${imageUri}:`, error);
          setAspectRatio(16 / 9); // Fallback aspect ratio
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
        // The key is to set width to 100% and provide the calculated aspect ratio.
        // Height should be undefined to allow the aspect ratio to work correctly.
        style={[styles.image, { aspectRatio }]}
        // Once the image is downloaded and ready, hide the loading indicator.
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
            contentWidth={width - 64}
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
