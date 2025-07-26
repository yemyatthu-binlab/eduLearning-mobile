import {
  IScreen,
  IScreenNavProp,
  Question,
  QuizScreen,
  RearrangeQuestion,
} from "@/api/types/modules";
import { ResultModal } from "@/components/molecules";
import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Card } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Animated,
  FlatList,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";

type Props = {
  screen: IScreen;
};

type TransformedQuiz = {
  id: string;
  title: string;
  prompt: string;
  slots: number;
  words: { id: string; text: string; roman?: string }[];
  correctOrder: string[]; // array of rearrangeIds in correct order
};

// Shuffle helper
function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

const RearrangeQuizScreen = ({ screen, onNext }: Props & IScreenNavProp) => {
  const quizScreen = screen.questions?.[0] as QuizScreen | undefined;

  const [quizzes, setQuizzes] = useState<TransformedQuiz[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!quizScreen) return;

    const backendQuestions = quizScreen.questions?.filter(
      (q: Question) => q.type === "REARRANGE" && q.rearrangeQuestion != null
    );

    if (!backendQuestions || backendQuestions.length === 0) {
      setQuizzes([]);
      return;
    }

    const transformed = backendQuestions.map((q) => {
      const rq = q.rearrangeQuestion as RearrangeQuestion;

      return {
        id: q.id,
        title: rq.title,
        prompt: rq.prompt,
        slots: rq.slots,
        words: shuffle(
          rq.words.map((w) => ({
            id: w.rearrangeId,
            text: w.text,
            roman: w.roman,
          }))
        ),
        correctOrder: rq.correctOrder.map((item) => item.rearrangeId),
      };
    });

    setQuizzes(transformed);
  }, [quizScreen]);

  useEffect(() => {
    fadeAnim.setValue(0);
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
          <Text>No rearrange quizzes found.</Text>
        </VStack>
      </DrawerMenu>
    );
  }

  const quiz = quizzes[currentIndex];

  const handleWordPress = (id: string) => {
    if (!selectedWords.includes(id) && selectedWords.length < quiz?.slots) {
      setSelectedWords([...selectedWords, id]);
    }
  };

  const handleSlotPress = (index: number) => {
    const newSelected = [...selectedWords];
    newSelected.splice(index, 1);
    setSelectedWords(newSelected);
  };

  const getWordById = (id: string) => quiz?.words.find((w) => w.id === id);

  const handleConfirm = useCallback(() => {
    const correct =
      JSON.stringify(selectedWords) === JSON.stringify(quiz?.correctOrder);

    setIsCorrect(correct);
    setModalVisible(true);
  }, [selectedWords, quiz?.correctOrder]);

  const handleModalAction = useCallback(() => {
    setModalVisible(false);
    if (isCorrect) {
      if (currentIndex + 1 < quizzes.length) {
        setSelectedWords([]);
        setCurrentIndex((prev) => prev + 1);
        fadeAnim.setValue(0);
      } else {
        onNext();
      }
    } else {
      setSelectedWords([]);
    }
  }, [isCorrect, currentIndex, quizzes.length, fadeAnim]);

  const isDisabled = selectedWords.length !== quiz?.slots;

  const progress = useMemo(() => {
    return ((currentIndex + 1) / quizzes.length) * 100;
  }, [currentIndex, quizzes.length]);

  return (
    <DrawerMenu>
      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-10"
      >
        <VStack className="px-6">
          <Text bold size="2xl">
            {quizScreen?.title}
          </Text>
          <Text medium className="text-gray-500 my-2">
            {quizScreen?.desc}
          </Text>
        </VStack>
        <Animated.View
          className="flex-1"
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
          {/* Progress bar */}
          <View className="h-2 bg-gray-200 rounded-full overflow-hidden mt-20 my-6 mx-6">
            <View
              className="h-full bg-green-500"
              style={{
                width: `${progress}%`,
              }}
            />
          </View>

          {/* <Text semibold center size="lg" className="mb-4 px-6">
            {quiz?.title}
          </Text> */}

          <View className="border border-gray-700 rounded-lg p-4 mb-6 mx-6">
            <Text className="text-center">{quiz?.prompt}</Text>
          </View>

          <Card size="lg" className="border border-gray-300 mx-6 mb-6">
            <View className="flex flex-row flex-wrap justify-center gap-2">
              {Array.from({ length: quiz?.slots }).map((_, index) => {
                const wordId = selectedWords[index];
                const word = wordId ? getWordById(wordId) : null;

                return (
                  <TouchableOpacity
                    key={index}
                    className="border border-black p-6 items-center justify-center rounded-md"
                    onPress={() => handleSlotPress(index)}
                    disabled={!word}
                  >
                    {word && (
                      <>
                        <Text semibold center>
                          {word.text}
                        </Text>
                        {word.roman && (
                          <Text center size="xs" className="text-gray-600">
                            {word.roman}
                          </Text>
                        )}
                      </>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </Card>

          <FlatList
            data={quiz?.words}
            numColumns={3}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            columnWrapperStyle={{ justifyContent: "space-between" }}
            renderItem={({ item }) => (
              <TouchableOpacity
                disabled={selectedWords.includes(item.id)}
                className={`w-[30%] m-1 p-2 border rounded-md items-center ${
                  selectedWords.includes(item.id)
                    ? "opacity-30 bg-gray-100"
                    : "bg-white"
                }`}
                onPress={() => handleWordPress(item.id)}
              >
                <Text semibold center>
                  {item.text}
                </Text>
                {item.roman && (
                  <Text size="xs" center className="text-gray-600">
                    {item.roman}
                  </Text>
                )}
              </TouchableOpacity>
            )}
            contentContainerClassName="mx-4"
          />
        </Animated.View>
      </ScrollView>

      <FooterAction
        currentIndex={currentIndex}
        total={quizzes.length}
        disabled={isDisabled}
        handleConfirm={handleConfirm}
        actionText={currentIndex + 1 < quizzes.length ? "Next" : "Finish"}
      />
      {/* <FooterAction
        currentIndex={currentIndex}
        total={trueFalseQuestions.length}
        disabled={selected === null}
        handleConfirm={handleConfirm}
      /> */}
      <ResultModal
        visible={modalVisible}
        isCorrect={isCorrect}
        isLast={currentIndex + 1 === quizzes.length}
        onClose={handleModalAction}
      />
    </DrawerMenu>
  );
};

export default RearrangeQuizScreen;
