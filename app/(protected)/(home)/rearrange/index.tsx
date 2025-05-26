import { ResultModal } from "@/components/molecules";
import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Card } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { rearrangeQuizzes } from "@/data/rearrangeQuizzes";
import { router } from "expo-router";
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

const RearrangeQuizScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const quiz = rearrangeQuizzes[currentIndex];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentIndex]);

  const handleWordPress = (id: string) => {
    if (!selectedWords.includes(id) && selectedWords.length < quiz.slots) {
      setSelectedWords([...selectedWords, id]);
    }
  };

  const handleSlotPress = (index: number) => {
    const newSelected = [...selectedWords];
    newSelected.splice(index, 1);
    setSelectedWords(newSelected);
  };

  const getWordById = (id: string) => quiz.words.find((w) => w.id === id);

  const handleConfirm = useCallback(() => {
    const correct =
      JSON.stringify(selectedWords) === JSON.stringify(quiz.correctOrder);

    setIsCorrect(correct);
    setModalVisible(true);
  }, [selectedWords, quiz.correctOrder]);

  const handleModalAction = useCallback(() => {
    setModalVisible(false);
    if (isCorrect) {
      if (currentIndex + 1 < rearrangeQuizzes.length) {
        setSelectedWords([]);
        setCurrentIndex((prev) => prev + 1);
        fadeAnim.setValue(0);
      } else {
        router.push("/vocabLesson");
      }
    } else {
      setSelectedWords([]);
    }
  }, [isCorrect, currentIndex, rearrangeQuizzes.length, fadeAnim]);

  const isDisabled = selectedWords.length === quiz.slots;

  const progress = useMemo(() => {
    return ((currentIndex + 1) / rearrangeQuizzes.length) * 100;
  }, [currentIndex]);

  return (
    <DrawerMenu>
      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-10"
      >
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
          <View className="h-2 bg-gray-200 rounded-full overflow-hidden mt-20 mb-4 mx-6">
            <View
              className="h-full bg-green-500"
              style={{
                width: `${progress}%`,
              }}
            />
          </View>

          <Text semibold center size="lg" className="mb-4 px-6">
            {quiz.title}
          </Text>

          <View className="border border-gray-700 rounded-lg p-4 mb-6 mx-6">
            <Text className="text-center">{quiz.prompt}</Text>
          </View>

          <Card size="lg" className="border border-gray-300 mx-6 mb-6">
            <View className="flex flex-row flex-wrap justify-center gap-2">
              {Array.from({ length: quiz.slots }).map((_, index) => {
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
                        <Text center size="xs" className="text-gray-600">
                          {word.roman}
                        </Text>
                      </>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </Card>

          <FlatList
            data={quiz.words}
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
                <Text size="xs" center className="text-gray-600">
                  {item.roman}
                </Text>
              </TouchableOpacity>
            )}
            contentContainerClassName="mx-4"
          />
        </Animated.View>
      </ScrollView>
      <FooterAction
        currentIndex={currentIndex}
        total={rearrangeQuizzes.length}
        disabled={!isDisabled}
        handleConfirm={handleConfirm}
        actionText={
          currentIndex + 1 < rearrangeQuizzes.length ? "Next" : "Finish"
        }
      />
      <ResultModal
        visible={modalVisible}
        isCorrect={isCorrect}
        isLast={currentIndex + 1 === rearrangeQuizzes.length}
        onClose={handleModalAction}
      />
    </DrawerMenu>
  );
};

export default RearrangeQuizScreen;
