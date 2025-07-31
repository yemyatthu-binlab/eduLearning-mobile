import { IScreenNavProp, Video, VideoItem } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import VideoPlayer from "@/components/atoms/Lessons/VideoPlayer/VideoPlayer";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import { Dimensions, Pressable, ScrollView, View } from "react-native";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");
const VIDEO_HEIGHT = 220;

const extractVimeoId = (url: string): string | null => {
  if (!url) return null;
  const match = url.match(/video\/(\d+)/);
  return match ? match[1] : null;
};

const VideoScreen = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: {
  screenData?: Video[];
} & IScreenNavProp) => {
  const [isScreenFocused, setIsScreenFocused] = useState(false);
  const carouselRef = useRef<ICarouselInstance>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const lesson = screenData?.[0];

  useFocusEffect(
    useCallback(() => {
      setIsScreenFocused(true);
      return () => {
        setIsScreenFocused(false);
      };
    }, [])
  );

  const renderItem = useCallback(
    ({ item, index }: { item: VideoItem; index: number }) => (
      <View key={item.id} className="flex-1 items-center px-4 ">
        <VideoPlayer
          uri={item.videoPath}
          isActive={currentIndex === index && isScreenFocused}
        />
        <Text bold size="lg" className="mt-4 text-center">
          {item.title}
        </Text>
        <Text className="mt-1 font-pyidaungsu text-center">{item.desc}</Text>
      </View>
    ),
    [currentIndex, isScreenFocused]
  );

  return (
    <DrawerMenu>
      <ScrollView className="flex-1 pt-20" showsVerticalScrollIndicator={false}>
        <View className="mx-8 mb-6">
          <Text
            bold
            size="3xl"
            className={`${
              isContainMyanmarTextAndIos(lesson?.title || "") ? "pt-8" : "pt-2"
            }`}
          >
            {lesson?.title}
          </Text>
          <Text className="pt-3 font-pyidaungsu">{lesson?.desc}</Text>
        </View>

        <View className="flex-1 justify-between pb-4">
          {lesson && lesson?.clips.length > 0 ? (
            <Carousel
              ref={carouselRef}
              data={lesson.clips}
              loop={false}
              width={width}
              height={VIDEO_HEIGHT + 100}
              style={{ width: "100%" }}
              enabled={lesson.clips.length > 1}
              onProgressChange={(_, progress) => {
                const newIndex = Math.round(progress);
                if (currentIndex !== newIndex) {
                  setCurrentIndex(newIndex);
                }
              }}
              renderItem={renderItem}
            />
          ) : (
            <View
              style={{ height: VIDEO_HEIGHT + 100 }}
              className="flex-1 justify-center items-center"
            >
              <Text>No video clips available.</Text>
            </View>
          )}
          {lesson && lesson.clips.length > 1 && (
            <View className="flex-row justify-center items-center mt-4 space-x-2">
              {lesson?.clips.map((_, index) => (
                <Pressable
                  key={index}
                  onPress={() =>
                    carouselRef.current?.scrollTo({ index, animated: true })
                  }
                  className="p-2"
                  hitSlop={6}
                >
                  <View
                    className={`rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "w-3 h-3 bg-blue-500"
                        : "w-2 h-2 bg-slate-300"
                    }`}
                  />
                </Pressable>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
      <LessonBottomBar
        onPressNext={onNext}
        title={nextScreenTitle}
        isLastScreen={isLastScreen}
        disableShadow
      />
    </DrawerMenu>
  );
};

export default VideoScreen;
