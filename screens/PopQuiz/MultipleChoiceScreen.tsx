import {
  IMultipleChoiceQuestion,
  IScreen,
  IScreenNavProp,
  Question,
  QuizScreen,
} from "@/api/types/modules";
import { OptionItem, ResultModal } from "@/components/molecules";
import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Animated, FlatList } from "react-native";

type MultipleChoiceScreenProps = {
  screen: IScreen;
};

const MultipleChoiceScreen = ({
  screen,
  onNext,
}: MultipleChoiceScreenProps & IScreenNavProp) => {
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

  const multipleChoiceQuestions = quizScreen.questions.filter(
    (q: Question) => q.multipleChoiceQuestion != null
  );

  const currentQuestionObj = multipleChoiceQuestions[currentIndex];
  const mcq =
    currentQuestionObj.multipleChoiceQuestion as IMultipleChoiceQuestion;

  // ✅ transform API structure to local structure
  const transformedOptions = mcq.options.map((option, index) => {
    const label = String.fromCharCode(65 + index); // A, B, C, D
    return {
      id: label,
      label,
      value: option.optionText,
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
      if (currentIndex + 1 < multipleChoiceQuestions.length) {
        setSelectedId(null);
        setCurrentIndex((prev) => prev + 1);
        fadeAnim.setValue(0);
      } else {
        onNext?.();
      }
    }
  }, [isCorrect, currentIndex, multipleChoiceQuestions.length, fadeAnim]);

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
          <Text
            medium
            className="text-gray-500 my-2"
            // style={{ lineHeight: 28 }}
          >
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
                ? "pt-4"
                : "pt-0"
            }`}
          >
            {mcq.title}
          </Text>

          <FlatList
            data={transformedOptions}
            renderItem={({ item }) => (
              <OptionItem
                label={item.label}
                value={item.value}
                isSelected={selectedId === item.id}
                onPress={() => setSelectedId(item.id)}
              />
            )}
            keyExtractor={(item) => item.id}
          />
        </VStack>

        <FooterAction
          currentIndex={currentIndex}
          total={multipleChoiceQuestions.length}
          disabled={!selectedId}
          handleConfirm={handleConfirm}
        />
      </Animated.View>

      <ResultModal
        visible={modalVisible}
        isCorrect={isCorrect}
        isLast={currentIndex + 1 === multipleChoiceQuestions.length}
        onClose={handleModalAction}
      />
    </DrawerMenu>
  );
};

export default MultipleChoiceScreen;
