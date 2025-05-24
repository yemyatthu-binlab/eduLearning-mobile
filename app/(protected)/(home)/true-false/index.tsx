import { ResultModal, TrueFalseOptionItem } from "@/components/molecules";
import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { trueFalseQuizData } from "@/data/multipleQuizData";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Animated, FlatList } from "react-native";

const MultipleChoice = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const currentQuestion = trueFalseQuizData[currentIndex];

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
    if (isCorrect) {
      if (currentIndex + 1 < trueFalseQuizData.length) {
        setSelected(null);
        setCurrentIndex(currentIndex + 1);
        fadeAnim.setValue(0);
      } else {
        router.push("/multiple-choice");
      }
    }
    setModalVisible(false);
  }, [isCorrect, currentIndex, trueFalseQuizData.length, fadeAnim]);

  return (
    <DrawerMenu>
      <VStack className="px-6 pt-20">
        <Text bold size="2xl">
          Pop quix __ true false
        </Text>
        <Text medium className="text-gray-500 my-2">
          True / False Quiz Questions!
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
            data={currentQuestion.options}
            renderItem={({ item }) => (
              <TrueFalseOptionItem
                value={item.value}
                isSelected={selected === item.value}
                onPress={() => setSelected(item.value)}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
          />
        </VStack>
        <FooterAction
          currentIndex={currentIndex}
          total={trueFalseQuizData.length}
          answer={selected}
          disabled={!selected}
          handleConfirm={handleConfirm}
        />
      </Animated.View>

      <ResultModal
        visible={modalVisible}
        isCorrect={isCorrect}
        isLast={currentIndex + 1 === trueFalseQuizData.length}
        onClose={handleModalAction}
      />
    </DrawerMenu>
  );
};

export default MultipleChoice;
