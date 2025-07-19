import {
  IScreenNavProp,
  VocLessonPhoto,
  VocLessonPhotoItem,
} from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { PlayIcon } from "@/icon/Home/home.icon";
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";
import { Image } from "expo-image";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";
import colors from "tailwindcss/colors";

const { width } = Dimensions.get("window");
const SLIDE_HEIGHT = width * 1.2;

const VocLessonScreen = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: {
  screenData?: VocLessonPhoto[];
} & IScreenNavProp) => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<ICarouselInstance>(null);

  // Use the first lesson object from the screenData array
  const lesson = screenData?.[0];
  const slides = lesson?.items || [];

  const player = useAudioPlayer(lesson?.audioLink);

  const handlePlayPause = () => {
    if (!player) return;

    const isPlaying = !isAudioPlaying;
    setIsAudioPlaying(isPlaying);
    if (Math.floor(player.currentTime) === Math.floor(player.duration)) {
      player.seekTo(0);
    }
    isPlaying ? player.play() : player.pause();
  };

  const renderItem = ({ item }: { item: VocLessonPhotoItem }) => (
    <View className="flex-1 bg-white rounded-xl overflow-hidden shadow-md border border-slate-200">
      <Image
        source={{ uri: item.imagePath }}
        style={{ width: "100%", height: width / 2, backgroundColor:'#e2e8f0' }}
        contentFit="cover"
        cachePolicy="memory"
        className="bg-slate-200"
      />
      <View className="p-5 flex-1">
        <Text bold className="text-2xl mb-2">
          {item.english}
        </Text>
        <Text className="text-lg text-slate-500 mb-4">
          {item.transliteration}
        </Text>
        <View className="flex-1">
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text className="text-base font-pyidaungsu">{item.myanmar}</Text>
          </ScrollView>
        </View>
      </View>
    </View>
  );

  return (
    <DrawerMenu>
      <View className="flex-1 bg-slate-50">
        <View className="pt-20 bg-white">
          <TouchableOpacity
            onPress={handlePlayPause}
            className="absolute z-10 top-[58] right-6 p-2 rounded-lg"
          >
            {isAudioPlaying ? (
              <Ionicons
                name="pause-outline"
                size={22}
                color={colors.blue[500]}
              />
            ) : (
              <PlayIcon width={25} height={25} fill={colors.slate[500]} />
            )}
          </TouchableOpacity>

          <View className="mx-8 mb-6">
            <Text bold size="3xl">
              {lesson?.title}
            </Text>
            <Text className="pt-3 font-pyidaungsu">
             {lesson?.desc}
            </Text>
          </View>
        </View>
        <View className="flex-1 justify-between pb-4">
          {slides.length > 0 ? (
            <Carousel
              ref={carouselRef}
              data={slides}
              loop={false}
              width={width}
              height={SLIDE_HEIGHT}
              mode="parallax"
              modeConfig={{
                parallaxScrollingScale: 0.9,
                parallaxScrollingOffset: 50,
              }}
              onProgressChange={(_, progress) => {
                setCurrentIndex(Math.round(progress));
              }}
              renderItem={renderItem}
            />
          ) : (
            <View
              style={{ height: SLIDE_HEIGHT }}
              className="flex-1 justify-center items-center"
            >
              <Text>No vocabulary items available.</Text>
            </View>
          )}

          {slides.length > 0 && (
            <View className="flex-row justify-center items-center mt-4 space-x-2">
              {slides.map((_, index) => (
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

export default VocLessonScreen;
