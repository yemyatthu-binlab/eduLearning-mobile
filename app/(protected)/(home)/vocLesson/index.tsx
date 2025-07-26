import {
  IScreenNavProp,
  VocLessonPhoto,
  VocLessonPhotoItem,
} from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import AudioPlayer from "@/components/atoms/Lessons/AudioPlayer/AudioPlayer";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { Image } from "expo-image";
import React, { useMemo } from "react";
import { FlatList, ScrollView, View } from "react-native";

const VocLessonScreen = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: {
  screenData?: VocLessonPhoto[];
} & IScreenNavProp) => {
  const lesson = screenData?.[0];
  const slides = lesson?.items || [];
  const numColumns = 2;

  const formattedData = useMemo(() => {
    const data = [...slides];
    const numberOfFullRows = Math.floor(data.length / numColumns);
    let numberOfElementsLastRow = data.length - numberOfFullRows * numColumns;
    while (
      numberOfElementsLastRow !== numColumns &&
      numberOfElementsLastRow !== 0
    ) {
      // Add a placeholder object. It needs a unique key.
      data.push({
        english: `blank-${numberOfElementsLastRow}`,
        empty: true,
      } as any);
      numberOfElementsLastRow++;
    }
    return data;
  }, [slides]);

  const renderItem = ({
    item,
  }: {
    item: VocLessonPhotoItem & { empty?: boolean };
  }) => {
    if (item.empty) {
      return <View className="flex-1 m-2" />;
    }

    return (
      <View className="flex-1 m-2 bg-white rounded-xl overflow-hidden shadow-lg shadow-slate-300 border border-slate-200">
        <View className="my-2">
          <Image
            source={{ uri: item.imagePath }}
            style={{
              width: "100%",
              height: 120,
              backgroundColor: "#fff",
            }}
            contentFit="contain"
            placeholder={"#fafafa"}
            cachePolicy="memory"
          />
        </View>
        <View className="p-4 flex-1">
          <Text bold className="text-xl mb-1">
            {item.english}
          </Text>
          <Text className="text-md text-slate-500 mb-2">
            {item.transliteration}
          </Text>
          <View style={{ maxHeight: 80, minHeight: 30 }}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text className="text-base font-pyidaungsu">{item.myanmar}</Text>
            </ScrollView>
          </View>
        </View>
      </View>
    );
  };

  return (
    <DrawerMenu>
      <View className="flex-1 bg-slate-50">
        <View className="pt-20 bg-white">
          <View className="mx-8 mb-6">
            <Text bold size="3xl">
              {lesson?.title}
            </Text>
            <Text className="pt-3 font-pyidaungsu">
              {lesson?.desc || "No Description has been added.."}
            </Text>
            <AudioPlayer audioUri={lesson?.audioLink} />
          </View>
        </View>

        <View className="flex-1">
          {slides.length > 0 ? (
            <FlatList
              data={formattedData}
              renderItem={renderItem}
              keyExtractor={(item) => item.english}
              numColumns={numColumns}
              contentContainerStyle={{ padding: 8 }}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <View className="flex-1 justify-center items-center">
              <Text>No vocabulary items available.</Text>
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
