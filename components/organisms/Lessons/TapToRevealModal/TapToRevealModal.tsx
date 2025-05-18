import { TapToRevelItemData } from "@/components/dummy";
import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalContent,
  ModalHeader,
} from "@/components/ui/modal";
import { Text } from "@/components/ui/text";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  ImageSourcePropType,
  ScrollView,
  View,
} from "react-native";
import Carousel from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");

type Props = {
  isVisible: boolean;
  onClose: () => void;
  initialIndex: number;
};

const TapToRevealModal = ({ isVisible, onClose, initialIndex }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    console.log("initialIndex::", initialIndex);

    setCurrentIndex(initialIndex);
  }, []);

  return (
    <Modal isOpen={isVisible} useRNModal onClose={onClose}>
      <ModalBackdrop />
      <ModalContent className="bg-white">
        <ModalHeader className="items-center justify-center">
          <View className="flex-row justify-center items-center my-4 space-x-2">
            {TapToRevelItemData.map((_, index) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full mx-1 bg-gray-300 ${
                  index === currentIndex ? "w-3 h-3" : "bg-gray-300"
                }`}
              />
            ))}
          </View>
        </ModalHeader>
        <ModalBody className="bg-white">
          <ScrollView className="flex-1 bg-red-500">
            <View className="flex-1 items-center justify-center bg-white">
              <View className="bg-white p-4 rounded-2xl w-[90%] max-h-[80%] items-center">
                <Carousel
                  width={width * 0.9}
                  height={400}
                  data={TapToRevelItemData}
                  defaultIndex={initialIndex}
                  onProgressChange={(_, progress) => {
                    const newIndex = Math.round(progress);
                    if (newIndex !== currentIndex) {
                      setCurrentIndex(newIndex);
                    }
                  }}
                  loop={false}
                  renderItem={({ item }) => (
                    <View className="items-center justify-center space-y-4">
                      <Text className="text-lg text-center font-pyidaungsu">
                        {item.title}
                      </Text>
                      <Image
                        source={item.imageUrl as ImageSourcePropType}
                        resizeMode="cover"
                        className="w-[180] h-[180] bg-slate-50 mt-3 rounded-xl"
                      />
                    </View>
                  )}
                />
              </View>
            </View>
          </ScrollView>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default TapToRevealModal;
