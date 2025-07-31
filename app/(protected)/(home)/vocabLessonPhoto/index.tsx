import {
  IScreenNavProp,
  VocLessonPhoto,
  VocLessonPhotoItem,
} from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import AudioPlayer from "@/components/atoms/Lessons/AudioPlayer/AudioPlayer";
import ImageViewerModal from "@/components/molecules/Lessons/ImageViewerModal/ImageViewerModal";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import { Image } from "expo-image";
import React, { useMemo, useState } from "react";
import { FlatList, Pressable, ScrollView, View } from "react-native";

const VocLessonPhotoScreen = ({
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
        <Pressable onPress={() => handleImagePress(item.imagePath)}>
          <Image
            source={{ uri: item.imagePath }}
            style={{
              width: "100%",
              height: 120,
              backgroundColor: "#fff",
            }}
            placeholder={"#fafafa"}
            cachePolicy="memory"
          />
        </Pressable>
        <View className="p-4 flex-1">
          <Text
            bold
            className={`text-xl mb-1 ${
              isContainMyanmarTextAndIos(item?.english || "") ? "pt-4" : "pt-1"
            }`}
          >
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
      <ScrollView
        className="flex-1 bg-slate-50"
        showsVerticalScrollIndicator={false}
      >
        <View className="pt-20 bg-white">
          <View className="mx-8 mb-6">
            <Text
              bold
              size="3xl"
              className={`mb-4  ${
                isContainMyanmarTextAndIos(lesson?.title || "")
                  ? "pt-8"
                  : "pt-2"
              }`}
            >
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

export default VocLessonPhotoScreen;
