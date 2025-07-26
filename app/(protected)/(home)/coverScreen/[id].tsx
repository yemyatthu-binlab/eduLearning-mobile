import { Cover, IScreenNavProp } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import ImageViewerModal from "@/components/molecules/Lessons/ImageViewerModal/ImageViewerModal";
import { DrawerMenu } from "@/components/template";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Image, Pressable, ScrollView, View } from "react-native";

const CoverScreen = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: {
  screenData?: Cover[];
} & IScreenNavProp) => {
  const currentList = screenData?.[0];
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

  return (
    <DrawerMenu>
      <View className="flex-1 pt-20">
        <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
          <View className="mx-8 mb-6">
            <Text bold size="3xl">
              {currentList?.title}
            </Text>
            <View className="mt-3 mb-2 flex-row">
              <Ionicons name="time-outline" size={22} />
              <Text bold size="lg" className="ml-3">
                {currentList?.learningHours}h {currentList?.learningMinutes}m
              </Text>
            </View>
            <View className="flex-row mt-2">
              <Button
                size="xl"
                onPress={onNext}
                className="flex-row rounded-md"
              >
                <ButtonText size="md">
                  {isLastScreen ? "Finish" : "Start"}
                </ButtonText>
              </Button>
            </View>
            <Text className="pt-3 mb-2">{currentList?.desc}</Text>
            <Pressable
              onPress={() => handleImagePress(currentList?.imageUrl || "")}
            >
              <Image
                source={{
                  uri: currentList?.imageUrl,
                }}
                className="w-full h-[350] rounded-xl mt-5 bg-slate-50"
              />
            </Pressable>
          </View>
        </ScrollView>
      </View>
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

export default CoverScreen;
