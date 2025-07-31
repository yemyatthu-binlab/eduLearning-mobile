import { FlashCardItem as IFlashCardItem } from "@/api/types/modules";
import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import { Dimensions, Image, Pressable, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import ImageViewerModal from "../ImageViewerModal/ImageViewerModal";

const { width: PAGE_WIDTH } = Dimensions.get("window");
const DURATION = 300;

type Props = {
  card: IFlashCardItem;
  index: number;
  total: number;
  onGotIt: () => void;
  onTryLater: () => void;
};

const FlashCardItem = ({ card, index, total, onGotIt, onTryLater }: Props) => {
  const isTopCard = index === 0;
  const isLastCard = index === total - 1;

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);
  const flipRotation = useSharedValue(0);

  const [isFlipped, setIsFlipped] = useState(false);
  const wasTopCard = useRef(isTopCard);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImagePress = (imagePath: string) => {
    if (imagePath?.length == 0) return;
    setSelectedImage(imagePath);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedImage(null);
  };

  useEffect(() => {
    if (wasTopCard.current && isLastCard && total > 1) {
      const targetScale = 1 - index * 0.05;
      const targetTranslateY = index % 2 === 0 ? 15 * index : -15 * index;
      const targetRotate = isTopCard ? 0 : index * -2;

      translateX.value = -PAGE_WIDTH / 2;
      translateY.value = targetTranslateY;
      scale.value = targetScale;
      rotate.value = targetRotate;

      translateX.value = withSpring(0);
    } else {
      const newScale = 1 - index * 0.05;
      const newTranslateY = index % 2 === 0 ? 15 * index : -15 * index;
      const newRotate = isTopCard ? 0 : index * -2;

      translateX.value = withSpring(0);
      scale.value = withSpring(newScale);
      translateY.value = withSpring(newTranslateY);
      rotate.value = withSpring(newRotate);
    }

    wasTopCard.current = isTopCard;
  }, [index, total]);

  const handleGotIt = () => {
    translateX.value = withTiming(
      PAGE_WIDTH,
      { duration: DURATION },
      (finished) => {
        if (finished) {
          runOnJS(onGotIt)();
        }
      }
    );
  };

  const handleTryLater = () => {
    if (isFlipped) {
      flipRotation.value = withTiming(0);
      runOnJS(setIsFlipped)(false);
    }
    translateX.value = withTiming(
      -PAGE_WIDTH,
      { duration: DURATION },
      (finished) => {
        if (finished) {
          runOnJS(onTryLater)();
        }
      }
    );
  };

  const toggleFlip = () => {
    if (!isTopCard) return;
    const targetValue = isFlipped ? 0 : 180;
    flipRotation.value = withTiming(targetValue, { duration: 500 });
    setIsFlipped(!isFlipped);
  };

  const animatedStyle = useAnimatedStyle(() => {
    if (index > 3) {
      return { display: "none" };
    }
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
        { rotate: `${rotate.value}deg` },
      ],
      position: "absolute",
      zIndex: total - index,
    };
  });

  const frontAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotateY: `${flipRotation.value}deg` }],
  }));

  const backAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotateY: `${flipRotation.value + 180}deg` }],
    backfaceVisibility: "hidden",
  }));

  return (
    <Animated.View style={[{ width: "80%", height: 450 }, animatedStyle]}>
      <Animated.View
        pointerEvents={isFlipped ? "none" : "auto"}
        className="border border-slate-300"
        style={[
          {
            width: "100%",
            height: "100%",
            borderRadius: 20,
            backgroundColor: "white",
            position: "absolute",
            backfaceVisibility: "hidden",
            overflow: "hidden",
          },
          frontAnimatedStyle,
        ]}
      >
        {card.imagePath && (
          <Pressable onPress={() => handleImagePress(card.imagePath || "")}>
            <Image
              source={{ uri: card.imagePath }}
              style={{ width: "100%", height: 200 }}
              className="bg-slate-200"
            />
          </Pressable>
        )}
        <ScrollView
          style={{ padding: 16 }}
          showsVerticalScrollIndicator={false}
        >
          <Text
            size="2xl"
            bold
            className={`${
              isContainMyanmarTextAndIos(card?.title || "") ? "pt-4" : "pt-1"
            }`}
          >
            {card.title}
          </Text>
          <Text
            style={{ marginTop: 8 }}
            className={`${
              isContainMyanmarTextAndIos(card?.title || "") ? "pt-4" : "pt-1"
            }`}
          >
            {card.desc}
          </Text>
        </ScrollView>
        <Pressable
          onPress={toggleFlip}
          style={{
            alignSelf: "center",
            padding: 16,
            opacity: isTopCard ? 1 : 0,
          }}
          disabled={!isTopCard}
        >
          <Ionicons name="sync-outline" size={24} color={"#000"} />
        </Pressable>
      </Animated.View>
      <Animated.View
        pointerEvents={isFlipped ? "auto" : "none"}
        className="border border-slate-300"
        style={[
          {
            width: "100%",
            height: "100%",
            borderRadius: 20,
            backgroundColor: "white",
            position: "absolute",
            justifyContent: "space-between",
          },
          backAnimatedStyle,
        ]}
      >
        <ScrollView
          style={{ padding: 16, flex: 1, width: "100%" }}
          showsVerticalScrollIndicator={false}
        >
          <Text
            className={`${
              isContainMyanmarTextAndIos(card?.title || "") ? "pt-4" : "pt-1"
            }`}
          >
            {card.backDescription}
          </Text>
        </ScrollView>

        <View className="flex-row items-center justify-center mb-5">
          <Pressable
            className={`bg-[#E2E8F0] py-3 px-5 rounded-2xl mr-3 ${
              index == total - 1 && "opacity-10"
            }`}
            onPress={handleTryLater}
            disabled={index == total - 1}
          >
            <Text size="lg" style={{ color: "#000" }}>
              Try Later
            </Text>
          </Pressable>
          <Pressable
            style={{
              backgroundColor: "#3B82F6",
              paddingVertical: 12,
              paddingHorizontal: 20,
              borderRadius: 16,
            }}
            onPress={handleGotIt}
          >
            <Text size="lg" style={{ color: "#fff" }}>
              Got It
            </Text>
          </Pressable>
        </View>
      </Animated.View>
      {modalVisible && (
        <ImageViewerModal
          isVisible={true}
          imageUrl={selectedImage}
          onClose={handleCloseModal}
        />
      )}
    </Animated.View>
  );
};

export default FlashCardItem;
