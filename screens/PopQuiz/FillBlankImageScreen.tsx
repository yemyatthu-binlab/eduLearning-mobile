import {
  IFillInTheBlankImageQuestion,
  IScreen,
  IScreenNavProp,
  Question,
  QuizScreen,
} from "@/api/types/modules";
import { ResultModal } from "@/components/molecules";
import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import clsx from "clsx";
import { Image } from "expo-image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Keyboard, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

type FillInBlankImageScreenProps = {
  screen: IScreen;
};
const FillInBlankImage = ({
  screen,
  onNext,
}: FillInBlankImageScreenProps & IScreenNavProp) => {
  const quizScreen = screen.questions?.[0] as QuizScreen | undefined;

  const [isInputFocused, setIsInputFocused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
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

  const fillBlankImageQuestions = quizScreen.questions.filter(
    (q: Question) => q.fillInTheBlankImageQuestion != null
  );

  const currentQuestionObj = fillBlankImageQuestions[currentIndex];
  const fbq =
    currentQuestionObj?.fillInTheBlankImageQuestion as IFillInTheBlankImageQuestion;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentIndex]);

  const handleConfirm = useCallback(() => {
    Keyboard.dismiss();
    if (!answer) return;
    const trimmed = answer.trim().toLowerCase();

    setIsCorrect(trimmed === fbq.correctAnswer.toLowerCase());
    setModalVisible(true);
  }, [answer, fbq.correctAnswer]);

  const handleModalAction = useCallback(() => {
    if (isCorrect) {
      if (currentIndex + 1 < fillBlankImageQuestions.length) {
        setAnswer("");
        setCurrentIndex(currentIndex + 1);
        fadeAnim.setValue(0);
      } else {
        onNext?.();
      }
    }
    setModalVisible(false);
  }, [isCorrect, currentIndex, fillBlankImageQuestions.length, fadeAnim]);

  return (
    <DrawerMenu>
      {/* <TouchableWithoutFeedback onPress={Keyboard.dismiss}> */}
      <KeyboardAwareScrollView
      // behavior={isInputFocused ? "padding" : undefined}
      // className="flex-1"
      >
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
          <VStack className="px-6 pt-20 flex-1">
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
              <Text medium className="text-gray-500 my-2 mb-6">
                {quizScreen.desc}
              </Text>
            )}

            <View className="bg-slate-100 mt-10 p-5 rounded-2xl">
              <Text medium size="lg" className="mb-6">
                {fbq.title}
              </Text>

              <Image
                source={{ uri: fbq.imageUrl }}
                style={{
                  width: "100%",
                  height: 160,
                  backgroundColor: "#64748b",
                  borderRadius: 12,
                }}
                placeholder={{ blurhash }}
                contentFit="contain"
                cachePolicy="memory"
              />

              <Input
                size="xl"
                className={clsx(
                  "bg-slate-200 mt-5 rounded-xl data-[focus=true]:border-slate-200"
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
          {/* <FooterAction
            currentIndex={currentIndex}
            total={fillBlankImageQuestions.length}
            disabled={!answer}
            handleConfirm={handleConfirm}
          /> */}
        </Animated.View>
      </KeyboardAwareScrollView>
      {/* </TouchableWithoutFeedback> */}

      <FooterAction
        currentIndex={currentIndex}
        total={fillBlankImageQuestions.length}
        disabled={!answer}
        handleConfirm={handleConfirm}
      />

      <ResultModal
        visible={modalVisible}
        isCorrect={isCorrect}
        isLast={currentIndex + 1 === fillBlankImageQuestions.length}
        onClose={handleModalAction}
      />
    </DrawerMenu>
  );
};

export default FillInBlankImage;
