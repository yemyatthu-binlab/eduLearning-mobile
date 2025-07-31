import {
  IScreen,
  IScreenNavProp,
  MatchingQuizQuestion,
  Question,
  QuizScreen,
} from "@/api/types/modules";
import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import React, { useEffect, useRef, useState } from "react";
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
  leftOptions: { id: string; text: string }[];
  rightOptions: { id: string; text: string }[];
  correctPairs: Record<string, string>;
};

function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

const MatchingQuizScreen = ({ screen, onNext }: Props & IScreenNavProp) => {
  const quizScreen = screen.questions?.[0] as QuizScreen | undefined;

  const [quizzes, setQuizzes] = useState<TransformedQuiz[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [locked, setLocked] = useState<Record<string, boolean>>({});
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!quizScreen) return;

    const backendQuestions = quizScreen.questions?.filter(
      (q: Question) => q.matchingQuizQuestion != null
    );

    if (!backendQuestions || backendQuestions.length === 0) {
      setQuizzes([]);
      return;
    }

    const transformed = backendQuestions.map((q) => {
      const mqq = q.matchingQuizQuestion as MatchingQuizQuestion;

      return {
        id: q.id,
        title: mqq.title,
        leftOptions: shuffle(
          mqq.leftOptions.map((opt) => ({
            id: opt.value,
            text: opt.text,
          }))
        ),
        rightOptions: shuffle(
          mqq.rightOptions.map((opt) => ({
            id: opt.value,
            text: opt.text,
          }))
        ),
        correctPairs: Object.fromEntries(
          mqq.correctPairs.map((pair) => [pair.leftValue, pair.rightValue])
        ),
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
  }, [currentQuizIndex]);

  if (!quizScreen) {
    return (
      <DrawerMenu>
        <VStack className="flex-1 justify-center items-center">
          <Text center medium size="xl" className=" text-error-600">
            No matching quizzes found.
          </Text>
        </VStack>
      </DrawerMenu>
    );
  }

  const quiz = quizzes[currentQuizIndex];
  const isComplete = Object.keys(matches).length === quiz?.leftOptions?.length;

  const handleSelect = (side: "left" | "right", id: string) => {
    if (side === "left") {
      if (!locked[id]) setSelectedLeft(id);
    } else if (selectedLeft) {
      const correctMatch = quiz.correctPairs[selectedLeft] === id;

      if (correctMatch) {
        setMatches((prev) => ({
          ...prev,
          [selectedLeft]: id,
        }));
        setLocked((prev) => ({
          ...prev,
          [selectedLeft]: true,
        }));
        setSelectedLeft(null);
      } else {
        setSelectedLeft(null);
      }
    }
  };

  const handleCheck = () => {
    if (currentQuizIndex + 1 < quizzes.length) {
      setCurrentQuizIndex((i) => i + 1);
      setMatches({});
      setLocked({});
      setSelectedLeft(null);
    } else {
      onNext();
    }
  };

  return (
    <DrawerMenu>
      {/* Progress Bar */}
      <View className="h-2 bg-gray-200 rounded-full overflow-hidden mt-20 mb-4 mx-6">
        <View
          className="h-full bg-green-500"
          style={{
            width: `${
              (Object.keys(matches).length / quiz?.leftOptions?.length) * 100
            }%`,
          }}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <VStack className="px-6">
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
            {quizScreen.desc}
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
            <Text medium size="xl" center className="mb-6 font-pyidaungsu">
              {quiz?.title}
            </Text>

            <View className="flex-row items-center">
              {/* LEFT SIDE */}
              <FlatList
                data={quiz?.leftOptions}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({ item }) => {
                  const isSelected = selectedLeft === item.id;
                  const isLocked = locked[item.id];
                  return (
                    <TouchableOpacity
                      className={`items-center justify-center p-3 border rounded-md mb-3 w-40 h-20 ${
                        isLocked
                          ? "bg-typography-gray opacity-65"
                          : isSelected
                          ? "bg-primary-500 border-primary-shade-1"
                          : "bg-white"
                      }`}
                      onPress={() => handleSelect("left", item.id)}
                      disabled={isLocked}
                    >
                      <Text
                        center
                        className={isSelected ? "text-white" : "text-black"}
                      >
                        {item.text}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
                contentContainerClassName="items-center justify-center pb-20"
              />

              {/* RIGHT SIDE */}
              <FlatList
                data={quiz?.rightOptions}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({ item }) => {
                  const isLocked = Object.values(matches).includes(item.id);
                  return (
                    <TouchableOpacity
                      className={`items-center justify-center p-3 border rounded-md mb-3 w-40 h-20 ${
                        isLocked ? "bg-typography-gray opacity-65" : "bg-white"
                      }`}
                      onPress={() => handleSelect("right", item.id)}
                      disabled={isLocked}
                    >
                      <Text className="text-center">{item.text}</Text>
                    </TouchableOpacity>
                  );
                }}
                contentContainerClassName="items-center justify-center pb-20"
              />
            </View>
          </VStack>
        </Animated.View>
      </ScrollView>

      <FooterAction
        currentIndex={currentQuizIndex}
        total={quizzes.length}
        disabled={!isComplete}
        handleConfirm={handleCheck}
        actionText={currentQuizIndex + 1 < quizzes.length ? "Next" : "Finish"}
      />
    </DrawerMenu>
  );
};

export default MatchingQuizScreen;
