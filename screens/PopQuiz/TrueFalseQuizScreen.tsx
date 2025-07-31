import {
  IScreen,
  IScreenNavProp,
  ITrueFalseQuestion,
  Question,
  QuizScreen,
} from "@/api/types/modules";
import { ResultModal, TrueFalseOptionItem } from "@/components/molecules";
import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated } from "react-native";

type TrueFalseQuizScreenProps = {
  screen: IScreen;
};

const TrueFalseQuizScreen = ({
  screen,
  onNext,
}: TrueFalseQuizScreenProps & IScreenNavProp) => {
  const quizScreen = screen.questions?.[0] as QuizScreen | undefined;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<boolean | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentIndex]);

  if (!quizScreen) {
    return (
      <DrawerMenu>
        <VStack className="p-4">
          <Text>No quiz data found.</Text>
        </VStack>
      </DrawerMenu>
    );
  }

  const trueFalseQuestions = quizScreen.questions.filter(
    (q: Question) => q.trueFalseQuestion != null
  );

  const currentQuestionObj = trueFalseQuestions[currentIndex];

  const tf = currentQuestionObj.trueFalseQuestion as ITrueFalseQuestion;

  const handleSelect = (value: boolean) => {
    setSelected(value);
  };

  const handleConfirm = useCallback(() => {
    if (selected === null) return;

    const correct = tf.isCorrect === selected;
    setIsCorrect(correct);
    setModalVisible(true);
  }, [selected, tf]);

  const handleModalAction = useCallback(() => {
    if (isCorrect) {
      if (currentIndex + 1 < trueFalseQuestions.length) {
        setCurrentIndex(currentIndex + 1);
        setSelected(null);
      } else {
        onNext();
      }
    }
    setModalVisible(false);
  }, [isCorrect, currentIndex, trueFalseQuestions.length]);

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
        <Text medium className="text-gray-500 my-2">
          {quizScreen.desc ?? ""}
        </Text>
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
        <VStack className="flex-1 px-6">
          <Text
            medium
            size="xl"
            className={`mb-6 ${
              isContainMyanmarTextAndIos(quizScreen?.title || "")
                ? "pt-4"
                : "pt-0"
            }`}
          >
            {tf.title}
          </Text>

          <TrueFalseOptionItem
            value={true}
            selected={selected === true}
            onPress={() => handleSelect(true)}
          />
          <TrueFalseOptionItem
            value={false}
            selected={selected === false}
            onPress={() => handleSelect(false)}
          />
        </VStack>
        <FooterAction
          currentIndex={currentIndex}
          total={trueFalseQuestions.length}
          disabled={selected === null}
          handleConfirm={handleConfirm}
        />
      </Animated.View>
      <ResultModal
        visible={modalVisible}
        isCorrect={isCorrect}
        isLast={currentIndex + 1 === trueFalseQuestions.length}
        onClose={handleModalAction}
      />
    </DrawerMenu>
  );
};

export default TrueFalseQuizScreen;
