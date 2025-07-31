import {
  IScreenNavProp,
  SpringList,
  SpringListItem,
} from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import AudioPlayer from "@/components/atoms/Lessons/AudioPlayer/AudioPlayer";
import ThemeModal from "@/components/organisms/common/ThemeModal/ThemeModal";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import React, { useState } from "react";
import { Image, Pressable, ScrollView, View } from "react-native";

const SpringyListScreen = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: {
  screenData?: SpringList[];
} & IScreenNavProp) => {
  const currentList = screenData?.[0];
  const [selectedItem, setSelectedItem] = useState<SpringListItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  // const [modalVisible, setModalVisible] = useState(false);
  // const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // const handleImagePress = (imagePath: string) => {
  //   if (imagePath?.length == 0) return;
  //   setIsDrawerOpen(false);
  //   setSelectedImage(imagePath);
  //   setModalVisible(true);
  // };

  // const handleCloseModal = () => {
  //   setModalVisible(false);
  //   setSelectedImage(null);
  // };

  const handleItemPress = (item: SpringListItem) => {
    setSelectedItem(item);
    setIsDrawerOpen(true);
  };

  return (
    <DrawerMenu>
      <ScrollView
        className="flex-1 pt-20"
        contentContainerClassName="flex-1"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-8 pb-6 bg-white">
          <Text
            bold
            size="3xl"
            className={`${
              isContainMyanmarTextAndIos(currentList?.title || "")
                ? "pt-8"
                : "pt-2"
            }`}
          >
            {currentList?.title}
          </Text>

          {currentList?.desc && (
            <Text className="mt-2 mb-3">{currentList.desc}</Text>
          )}
          <AudioPlayer audioUri={currentList?.audioLink} />
        </View>

        <View className="flex-1 bg-slate-100 px-5 pt-4">
          {currentList?.items?.map((item) => (
            <Pressable
              key={item.id}
              className="bg-white p-5 rounded-lg mb-3 shadow-sm"
              onPress={() => handleItemPress(item)}
            >
              <Text className="text-lg font-semibold">{item.title}</Text>
            </Pressable>
          ))}
        </View>
        {isDrawerOpen && selectedItem && (
          <ThemeModal
            type="simple"
            position="bottom"
            visible={isDrawerOpen}
            modalHeight={400}
            onClose={() => setIsDrawerOpen(false)}
          >
            <ScrollView className="mx-2" showsVerticalScrollIndicator={false}>
              <Text bold size="lg">
                {selectedItem.title}
              </Text>
              <Text>{selectedItem.desc}</Text>
              {selectedItem.imageUrl && (
                <Image
                  source={{ uri: selectedItem.imageUrl }}
                  className="w-full h-64 rounded-xl mt-2 bg-slate-100 mb-6"
                  resizeMode="cover"
                />
              )}
            </ScrollView>
          </ThemeModal>
        )}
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

export default SpringyListScreen;
