import {
  IImageChoiceQuestion,
  IScreen,
  IScreenNavProp,
  Question,
  QuizScreen,
} from "@/api/types/modules";
import { ResultModal } from "@/components/molecules";
import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import clsx from "clsx";
import { Image } from "expo-image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Animated, FlatList, TouchableOpacity, View } from "react-native";

type ImageChoiceScreenProps = {
  screen: IScreen;
};

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const ImageChoiceScreen = ({
  screen,
  onNext,
}: ImageChoiceScreenProps & IScreenNavProp) => {
  const quizScreen = screen.questions?.[0] as QuizScreen | undefined;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  if (!quizScreen) {
    return (
      <DrawerMenu>
        <VStack className="p-4">
          <Text>No quiz data found.</Text>
        </VStack>
      </DrawerMenu>
    );
  }

  const imageChoiceQuestions = quizScreen.questions.filter(
    (q: Question) => q.imageChoiceQuestion != null
  );

  const currentQuestionObj = imageChoiceQuestions[currentIndex];
  const imc = currentQuestionObj.imageChoiceQuestion as IImageChoiceQuestion;

  const transformedOptions = imc.options.map((option, index) => {
    const label = String.fromCharCode(65 + index); // A, B, C, D
    return {
      id: label,
      label,
      image: option.imageUrl,
      isCorrect: option.isCorrect,
    };
  });

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentIndex]);

  const handleConfirm = useCallback(() => {
    if (!selectedId) return;

    const selectedOption = transformedOptions.find(
      (opt) => opt.id === selectedId
    );
    const correct = selectedOption?.isCorrect === true;

    setIsCorrect(correct);
    setModalVisible(true);
  }, [selectedId, transformedOptions]);

  const handleModalAction = useCallback(() => {
    setModalVisible(false);
    if (isCorrect) {
      if (currentIndex + 1 < imageChoiceQuestions.length) {
        setSelectedId(null);
        setCurrentIndex((prev) => prev + 1);
        fadeAnim.setValue(0);
      } else {
        onNext?.();
      }
    }
  }, [isCorrect, currentIndex, imageChoiceQuestions.length, fadeAnim]);

  return (
    <DrawerMenu>
      <VStack className="px-6 pt-20">
        <Text
          bold
          size="2xl"
          className={`${
            isContainMyanmarTextAndIos(quizScreen?.title || "")
              ? "pt-4"
              : "pt-2"
          }`}
        >
          {quizScreen.title}
        </Text>
        {!!quizScreen.desc && (
          <Text medium className="text-gray-500 my-2">
            {quizScreen.desc}
          </Text>
        )}
      </VStack>

      <Animated.View
        className="mt-8 flex-1"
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
          <Text
            medium
            size="xl"
            className={`mb-6 ${
              isContainMyanmarTextAndIos(quizScreen?.title || "")
                ? "pt-2"
                : "pt-0"
            }`}
          >
            {imc.title}
          </Text>

          <FlatList
            data={transformedOptions}
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSelectedId(item.id)}
                className={clsx(
                  "flex-1 rounded-3xl mx-1 overflow-hidden mb-4 border-4",
                  selectedId === item.id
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
            )}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
          />
        </VStack>

        <FooterAction
          currentIndex={currentIndex}
          total={imageChoiceQuestions.length}
          disabled={!selectedId}
          handleConfirm={handleConfirm}
        />
      </Animated.View>

      <ResultModal
        visible={modalVisible}
        isCorrect={isCorrect}
        isLast={currentIndex + 1 === imageChoiceQuestions.length}
        onClose={handleModalAction}
      />
    </DrawerMenu>
  );
};

export default ImageChoiceScreen;
