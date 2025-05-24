import { ResultModal } from "@/components/molecules";
import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { multipleChoieImageData } from "@/data/multipleQuizData";
import clsx from "clsx";
import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Animated, FlatList, TouchableOpacity, View } from "react-native";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const ImageChoiceQuestion = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const currentQuestion = multipleChoieImageData[currentIndex];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentIndex]);

  const handleConfirm = useCallback(() => {
    if (!selected) return;

    setIsCorrect(selected === currentQuestion.correctAnswer);
    setModalVisible(true);
  }, [selected, currentQuestion.correctAnswer]);

  const handleModalAction = useCallback(() => {
    setModalVisible(false);
    if (isCorrect) {
      if (currentIndex + 1 < multipleChoieImageData.length) {
        setSelected(null);
        setCurrentIndex(currentIndex + 1);
        fadeAnim.setValue(0);
      } else {
        router.push("/matching-quiz");
      }
    }
  }, [isCorrect, currentIndex, multipleChoieImageData.length, fadeAnim]);

  const renderItem = ({
    item,
  }: {
    item: { id: string; label: string; image: string };
  }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => setSelected(item.id)}
      className={clsx(
        "flex-1 rounded-3xl mx-1 overflow-hidden mb-4 border-4",
        selected === item.id
          ? "border-[#446CFC] bg-[#446CFC]"
          : "border-transparent bg-[#1F1F1F]"
      )}
    >
      <View className="py-2 items-center">
        <Text semibold center size="lg" className="text-white">
          {item.id}
        </Text>
      </View>
      <Image
        source={{ uri: item.image }}
        style={{
          flex: 1,
          width: "100%",
          height: 150,
          backgroundColor: "#64748b",
        }}
        placeholder={{ blurhash }}
        contentFit="cover"
        cachePolicy="memory"
      />
    </TouchableOpacity>
  );

  return (
    <DrawerMenu>
      <VStack className="px-6 pt-20">
        <Text bold size="2xl">
          Multiple image choice
        </Text>
        <Text medium className="text-gray-500 my-2">
          Multiple image choice description
        </Text>
      </VStack>
      <Animated.View
        className="mt-12 flex-1"
        style={[
          {
            opacity: fadeAnim,
            transform: [
              {
                translateX: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [100, 0],
                }),
              },
            ],
          },
        ]}
      >
        <VStack className="px-6 flex-1">
          <Text medium size="xl" className="mb-6">
            {currentQuestion.question}
          </Text>
          <FlatList
            key={`question-${currentIndex}`} // To force re-render on question change
            data={currentQuestion.options}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            numColumns={2}
            bounces={false}
          />
        </VStack>
        <FooterAction
          currentIndex={currentIndex}
          total={multipleChoieImageData.length}
          answer={selected}
          disabled={!selected}
          handleConfirm={handleConfirm}
        />
      </Animated.View>
      <ResultModal
        visible={modalVisible}
        isCorrect={isCorrect}
        isLast={currentIndex + 1 === multipleChoieImageData.length}
        onClose={handleModalAction}
      />
    </DrawerMenu>
  );
};

export default ImageChoiceQuestion;
