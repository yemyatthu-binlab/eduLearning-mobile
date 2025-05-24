import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { blurhash } from "@/utils/helper";
import { Image } from "expo-image";
import React, { useState } from "react";
import { Dimensions, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");

const slideShowData = [
  {
    id: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1486825586573-7131f7991bdd?ixid=M3w3MjY2NnwwfDF8c2VhcmNofDF8fHNsaWRlc2hvdyUyMHRlc3R8ZW58MHx8fHwxNzQ3NDk2MDY4fDA&ixlib=rb-4.1.0&w=2000&h=1100&fit=max&q=80&fm=jpg&cs=tinysrgb&w=1000",
    title: "Test Title",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    id: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1600439614353-174ad0ee3b25?ixid=M3w3MjY2NnwwfDF8c2VhcmNofDR8fEltYWdlJTIwMnxlbnwwfHx8fDE3NDc1NTYwNzJ8MA&ixlib=rb-4.1.0&w=2000&h=1100&fit=max&q=80&fm=jpg&cs=tinysrgb&w=1000",
    title: "Test Title",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    id: 3,
    imageUrl:
      "https://cdn.coassemble.com/upload/11729/image/15835694-f3ca-41ca-b5ab-e4e8516aa6bc.jpg",
    title: "Test Title",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
];

const SlideshowScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <DrawerMenu>
      <View className="flex-1 pt-20">
        <View className="flex-1 mb-6">
          <View className="px-8 pb-14 bg-white">
            <Text bold size="3xl">
              Slide Show Screen
            </Text>
            <Text className="pt-3">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras
              tempus vulputate enim in elementum. Suspendisse ligula ex.
            </Text>
          </View>
          <View className="flex-1 bg-slate-100">
            <Carousel
              autoPlayInterval={2000}
              data={slideShowData}
              loop={false}
              pagingEnabled={true}
              snapEnabled={true}
              width={width}
              style={{
                width: width,
              }}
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
                <View className="flex-1 rounded-xl overflow-hidden">
                  {/* <Image
                    source={{ uri: item.imageUrl }}
                    resizeMode="cover"
                    className="w-full h-[200] bg-slate-50 mt-3 rounded-tr-xl rounded-tl-xl"
                  /> */}
                  <Image
                    source={{ uri: item.imageUrl }}
                    style={{
                      flex: 1,
                      width: "100%",
                      height: 200,
                      backgroundColor: "#64748b",
                    }}
                    placeholder={{ blurhash: blurhash }}
                    contentFit="cover"
                    cachePolicy="memory"
                  />
                  <View className="bg-white p-5">
                    <Text className="text-lg" bold>
                      {item.title}
                    </Text>
                    <Text className="text-lg">{item.description}</Text>
                  </View>
                </View>
              )}
            />
          </View>
          <View className="flex-row justify-center items-center mt-4 -mb-4 space-x-2">
            {slideShowData.map((_, index) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full mx-1 bg-gray-300 ${
                  index === currentIndex ? "w-4 h-4" : "bg-gray-300"
                }`}
              />
            ))}
          </View>
        </View>
      </View>
      <LessonBottomBar currentLessonid={5} disableShadow={true} />
    </DrawerMenu>
  );
};

export default SlideshowScreen;
