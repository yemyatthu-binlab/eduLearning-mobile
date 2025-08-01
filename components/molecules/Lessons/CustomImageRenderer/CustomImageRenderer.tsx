import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, View } from "react-native";
import { TNode } from "react-native-render-html";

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

export default CustomImageRenderer;
