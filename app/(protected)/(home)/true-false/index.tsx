import { ResultModal, TrueFalseOptionItem } from "@/components/molecules";
import { DrawerMenu } from "@/components/template";
import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { trueFalseQuizData } from "@/data/multipleQuizData";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Animated, FlatList } from "react-native";

const MultipleChoice = () => {
  const [showDrawer, setShowDrawer] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const currentQuestion = trueFalseQuizData[currentIndex];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentIndex]);

  useEffect(() => {
    if (modalVisible) {
      scaleAnim.setValue(0);
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        friction: 5,
      }).start();
    }
  }, [modalVisible]);

  const handleConfirm = () => {
    if (!selected) return;

    setIsCorrect(selected === currentQuestion.correctAnswer);
    setModalVisible(true);
  };

  const handleModalAction = () => {
    if (isCorrect) {
      if (currentIndex + 1 < trueFalseQuizData.length) {
        setSelected(null);
        setCurrentIndex(currentIndex + 1);
        fadeAnim.setValue(0);
      } else {
        router.dismissAll();
      }
    }
    setModalVisible(false);
  };

  return (
    <DrawerMenu>
      <VStack className="px-6 pt-36">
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
        <HStack className="bg-slate-50 justify-between items-center pb-10 px-6 border-t border-t-slate-100">
          <Text center className="mt-10 flex-1 text-gray-500">
            {currentIndex + 1} of {trueFalseQuizData.length}
          </Text>
          <Button
            size="xl"
            onPress={handleConfirm}
            className="rounded-full absolute items-center right-6"
            isDisabled={!selected}
          >
            <ButtonText size="md">Confirm</ButtonText>
          </Button>
        </HStack>
      </Animated.View>

      <ResultModal
        visible={modalVisible}
        isCorrect={isCorrect}
        isLast={currentIndex + 1 === trueFalseQuizData.length}
        onClose={handleModalAction}
        scaleAnim={scaleAnim}
      />
    </DrawerMenu>
  );
};

export default MultipleChoice;
