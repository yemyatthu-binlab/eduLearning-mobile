import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import FlashCardItem from "@/components/molecules/Lessons/FlashCardItem/FlashCardItem";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import { Dimensions, Pressable, View } from "react-native";
import {
  Extrapolation,
  interpolate,
  useSharedValue,
} from "react-native-reanimated";
import Carousel, {
  ICarouselInstance,
  TAnimationStyle,
} from "react-native-reanimated-carousel";

const data = [
  {
    id: 1,
    title: "AT AT Walker",
    description:
      "This is the type of tranport vehicle for storm tropper and all kind of weapons they normally used. AT At full name is All Terrain Armor Tranport, like it name suggest, it can act as tank for front line battle and can also used as transportation.",
    imageUrl:
      "https://static.coassemble.com/uploads/unit/266018/tile/3965406/873dee1dde8de22d20b6ac84125140779cd4e40c.jpeg",
  },
  {
    id: 2,
    title: "AImage 2",
    description:
      "This is the type of tranport vehicle for storm tropper and all kind of weapons they normally used. AT At full name is All Terrain Armor Tranport, like it name suggest, it can act as tank for front line battle and can also used as transportation.",
    imageUrl:
      "https://cdn.coassemble.com/upload/11729/image/e830fade-2cb6-4659-9338-78588e1507e2.jpg",
  },
  {
    id: 3,
    title: "Image 3",
    description:
      "This is the type of tranport vehicle for storm tropper and all kind of weapons they normally used. AT At full name is All Terrain Armor Tranport, like it name suggest, it can act as tank for front line battle and can also used as transportation.",
    imageUrl:
      "https://cdn.coassemble.com/upload/11729/image/e99dd2cd-88a8-46c3-ad9b-f8a61e67a6cf.jpg",
  },
  {
    id: 4,
    title: "AT AT Walker",
    description:
      "This is the type of tranport vehicle for storm tropper and all kind of weapons they normally used. AT At full name is All Terrain Armor Tranport, like it name suggest, it can act as tank for front line battle and can also used as transportation.",
    imageUrl:
      "https://static.coassemble.com/uploads/unit/266018/tile/3965406/873dee1dde8de22d20b6ac84125140779cd4e40c.jpeg",
  },
  {
    id: 5,
    title: "AImage 2",
    description:
      "This is the type of tranport vehicle for storm tropper and all kind of weapons they normally used. AT At full name is All Terrain Armor Tranport, like it name suggest, it can act as tank for front line battle and can also used as transportation.",
    imageUrl:
      "https://cdn.coassemble.com/upload/11729/image/e830fade-2cb6-4659-9338-78588e1507e2.jpg",
  },
  {
    id: 6,
    title: "Image 3",
    description:
      "This is the type of tranport vehicle for storm tropper and all kind of weapons they normally used. AT At full name is All Terrain Armor Tranport, like it name suggest, it can act as tank for front line battle and can also used as transportation.",
    imageUrl:
      "https://cdn.coassemble.com/upload/11729/image/e99dd2cd-88a8-46c3-ad9b-f8a61e67a6cf.jpg",
  },
];

const FlashCard = () => {
  const PAGE_WIDTH = Dimensions.get("window").width;
  const carouselRef = useRef<ICarouselInstance>(null);
  const directionAnimVal = useSharedValue(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLessonFinish, setIsLessonFinish] = useState(false);
  const [cards, setCards] = useState(data);

  const animationStyle: TAnimationStyle = useCallback(
    (value: number) => {
      "worklet";
      const translateY = interpolate(value, [0, 1], [0, -15]);

      const translateX =
        interpolate(value, [-1, 0], [PAGE_WIDTH, 0], Extrapolation.CLAMP) *
        directionAnimVal.value;

      const rotateZ =
        interpolate(value, [-1, 0], [15, 0], Extrapolation.CLAMP) *
        directionAnimVal.value;

      const zIndex = Math.round(
        interpolate(
          value,
          [0, 1, 2, 3, 4],
          [0, 1, 2, 3, 4].map((v) => (data.length - v) * 10),
          Extrapolation.CLAMP
        )
      );

      const scale = interpolate(value, [0, 1], [1, 0.95]);

      const opacity = interpolate(
        value,
        [-1, -0.8, 0, 1],
        [0, 0.9, 1, 0.85],
        Extrapolation.EXTEND
      );

      return {
        transform: [
          { translateY },
          { translateX },
          { rotateZ: `${rotateZ}deg` },
          { scale },
        ],
        zIndex,
        opacity,
      };
    },
    [PAGE_WIDTH]
  );

  const handleGotIt = (id: number) => {
    if (activeIndex == data.length - 1) {
      return setIsLessonFinish(true);
    }
    carouselRef?.current?.next();
  };

  const handleTryLater = (id: number) => {
    // setCards((prev) => {
    //   const index = prev.findIndex((card) => card.id === id);
    //   if (index === -1) return prev;
    //   const newCards = [...prev];
    //   const [movedCard] = newCards.splice(index, 1);
    //   return [...newCards, movedCard];
    // });
    if (activeIndex == data.length - 1) {
      return setIsLessonFinish(true);
    }
    carouselRef?.current?.next();
  };

  return (
    <DrawerMenu>
      <View className="flex-1 relative pt-20">
        <View className="mx-8">
          <Text bold size="3xl">
            Flash Card Screen
          </Text>
          <Text className="pt-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras
            tempus.
          </Text>
        </View>

        {isLessonFinish ? (
          <View className="items-center justify-center mt-32 mx-5 py-10 rounded-2xl px-5 bg-slate-50">
            <Text bold size="3xl" className="text-center">
              All done!
            </Text>
            <Text className="mt-5 text-center">
              Continue to the next screen or go through the flashcards again
            </Text>
            <View className="flex-row gap-5 mt-5">
              <Pressable
                className="bg-gray-200 p-3 rounded-2xl active:opacity-80 pl-10"
                onPress={() => {
                  setIsLessonFinish(false);
                  // carouselRef?.current?.scrollTo(0);
                }}
              >
                <Ionicons
                  name="sync-outline"
                  size={20}
                  className="absolute top-[13] left-2"
                  color={"#000"}
                />
                <Text size="lg" className="text-center text-black">
                  Restart
                </Text>
              </Pressable>
              <Pressable
                className="bg-blue-500  p-3 rounded-2xl active:opacity-80"
                onPress={() => {
                  router.push({
                    pathname: "/coverScreen",
                  });
                }}
              >
                <Text size="lg" className="text-center text-white">
                  Continue
                </Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <Carousel
            loop={false}
            pagingEnabled
            style={{
              width: PAGE_WIDTH,
              height: 700,
              marginTop: -80,
            }}
            ref={carouselRef}
            defaultIndex={0}
            vertical={false}
            width={PAGE_WIDTH}
            height={700}
            data={cards}
            onConfigurePanGesture={(g) => {
              g.onChange((e) => {
                "worklet";
                directionAnimVal.value = Math.sign(e.translationX);
              });
            }}
            onProgressChange={(_, absoluteProgress) => {
              setActiveIndex(Math.round(absoluteProgress));
            }}
            onScrollStart={() => {
              if (activeIndex == data.length - 1) {
                setIsLessonFinish(true);
              }
            }}
            fixedDirection="negative"
            renderItem={({ index, item }) => (
              <FlashCardItem
                key={index}
                img={item.imageUrl}
                activeIndex={activeIndex}
                currentIndex={index}
                onGotIt={handleGotIt}
                onTryLater={handleTryLater}
              />
            )}
            customAnimation={animationStyle}
            windowSize={5}
          />
        )}
      </View>
      <LessonBottomBar currentLessonid={3} disableShadow />
    </DrawerMenu>
  );
};

export default FlashCard;
