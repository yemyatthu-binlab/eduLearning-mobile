import { IScreenNavProp, SlideShow } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import AudioPlayer from "@/components/atoms/Lessons/AudioPlayer/AudioPlayer";
import ImageViewerModal from "@/components/molecules/Lessons/ImageViewerModal/ImageViewerModal";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import { Image } from "expo-image";
import { useRouter } from "expo-router"; // Import useRouter for navigation
import React, { useRef, useState } from "react";
import { Dimensions, Pressable, ScrollView, View } from "react-native";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");
const IMAGE_HEIGHT = 300; // Define a fixed height for the image
const SLIDE_HEIGHT = 500; // Total height for the slide item

const SlideshowScreen = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: {
  screenData?: SlideShow[];
} & IScreenNavProp) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const slideScreen = screenData?.[0];
  const slides = slideScreen?.images || [];
  const carouselRef = useRef<ICarouselInstance>(null);
  const router = useRouter();

  const handleImagePress = (imagePath: string) => {
    setSelectedImage(imagePath);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedImage(null);
  };

  return (
    <DrawerMenu>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="pt-20 px-8 pb-14 bg-white">
          <Text
            bold
            size="3xl"
            className={`${
              isContainMyanmarTextAndIos(slideScreen?.title || "")
                ? "pt-8"
                : "pt-2"
            }`}
          >
            {slideScreen?.title}
          </Text>
          <Text className="pt-3 mb-3">{slideScreen?.desc}</Text>
          <AudioPlayer audioUri={slideScreen?.audioLink} />
        </View>

        <View className="flex-1 bg-slate-100 p-4 justify-between">
          <View>
            {slides.length > 0 ? (
              <Carousel
                ref={carouselRef}
                autoPlayInterval={2000}
                data={slides}
                loop={false}
                pagingEnabled={true}
                snapEnabled={true}
                width={width - 32}
                height={SLIDE_HEIGHT}
                mode="parallax"
                modeConfig={{
                  parallaxScrollingScale: 0.9,
                  parallaxScrollingOffset: 50,
                }}
                onProgressChange={(_, progress) => {
                  const newIndex = Math.round(progress);
                  if (newIndex !== currentIndex) {
                    setCurrentIndex(newIndex);
                  }
                }}
                renderItem={({ item }) => (
                  <View className="flex-1 rounded-xl overflow-hidden bg-white">
                    <Pressable onPress={() => handleImagePress(item.imagePath)}>
                      <Image
                        source={{ uri: item.imagePath }}
                        style={{
                          width: "100%",
                          height: IMAGE_HEIGHT,
                          backgroundColor: "#64748b",
                        }}
                        contentFit="cover"
                        cachePolicy="memory"
                      />
                    </Pressable>
                    <View className="p-5 flex-1">
                      <Text className="text-lg" bold>
                        {item.title}
                      </Text>
                      <Text className="text-base mt-1">{item.desc}</Text>
                    </View>
                  </View>
                )}
              />
            ) : (
              <View
                style={{ height: SLIDE_HEIGHT }}
                className="flex-1 justify-center items-center"
              >
                <Text>No slides available</Text>
              </View>
            )}
          </View>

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
                    className={`rounded-full bg-gray-300 ${
                      index === currentIndex ? "w-4 h-4" : "w-2 h-2"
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
      <ImageViewerModal
        isVisible={modalVisible}
        imageUrl={selectedImage}
        onClose={handleCloseModal}
      />
    </DrawerMenu>
  );
};

export default SlideshowScreen;
