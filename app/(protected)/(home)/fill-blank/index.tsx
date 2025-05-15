import { ResultModal } from "@/components/molecules";
import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import clsx from "clsx";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const questions = [
  {
    id: 1,
    type: "short",
    title: "short answer",
    subtitle: "Fill blank",
    question: "She ___ going to the market when it started to rain.",
    correctAnswer: "was",
  },
  {
    id: 2,
    type: "short",
    title: "short answer",
    subtitle: "Fill blank",
    question: "They ___ playing football when we arrived.",
    correctAnswer: "were",
  },
];

const FillInBlank = () => {
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const currentQuestion = questions[currentIndex];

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

  const handleConfirm = useCallback(() => {
    Keyboard.dismiss();
    if (!answer) return;
    const trimmed = answer.trim().toLowerCase();

    setIsCorrect(trimmed === currentQuestion.correctAnswer.toLowerCase());
    setModalVisible(true);
  }, [answer, currentQuestion.correctAnswer]);

  const handleModalAction = useCallback(() => {
    if (isCorrect) {
      if (currentIndex + 1 < questions.length) {
        setAnswer("");
        setCurrentIndex(currentIndex + 1);
        fadeAnim.setValue(0);
      } else {
        router.dismissAll();
      }
    }
    setModalVisible(false);
  }, [isCorrect, currentIndex, questions.length, fadeAnim]);

  return (
    <DrawerMenu>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          behavior={isInputFocused ? "padding" : undefined}
          className="flex-1"
        >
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
            <VStack className="px-6 pt-36 flex-1">
              <Text bold size="2xl">
                {currentQuestion.title}
              </Text>
              <Text size="md" className="text-gray-700 my-2">
                {currentQuestion.subtitle}
              </Text>

              <View className="bg-slate-100 mt-10 p-5 rounded-2xl">
                <Text medium size="lg" className="mb-6">
                  {currentQuestion.question}
                </Text>
                <Input
                  size="xl"
                  className={clsx(
                    "bg-slate-200 rounded-xl data-[focus=true]:border-slate-200"
                  )}
                >
                  <InputField
                    type="text"
                    className="text-base"
                    placeholder="Type your answer here..."
                    value={answer}
                    onChangeText={setAnswer}
                    onFocus={() => setIsInputFocused(true)}
                    onBlur={() => setIsInputFocused(false)}
                  />
                </Input>
              </View>
            </VStack>
            <FooterAction
              currentIndex={currentIndex}
              total={questions.length}
              answer={answer}
              disabled={!answer}
              handleConfirm={handleConfirm}
            />
            {/* <HStack className="bg-slate-50 justify-between items-center py-6 px-6 border-t border-t-slate-100">
              <Text center className="flex-1 text-gray-500">
                {currentIndex + 1} of {questions.length}
              </Text>
              <Text
                size="md"
                bold
                className={clsx("absolute right-6 text-right", {
                  "text-gray-400": !answer,
                  "text-primary-500": answer,
                })}
                disabled={!answer}
                onPress={handleConfirm}
              >
                Confirm
              </Text>
            </HStack> */}
          </Animated.View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>

      <ResultModal
        visible={modalVisible}
        isCorrect={isCorrect}
        isLast={currentIndex + 1 === questions.length}
        onClose={handleModalAction}
        scaleAnim={scaleAnim}
      />
    </DrawerMenu>
  );
};

export default FillInBlank;
