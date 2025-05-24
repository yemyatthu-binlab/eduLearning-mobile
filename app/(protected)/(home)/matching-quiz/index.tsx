import { FooterAction } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";

type MatchItem = { id: string; text: string };

const quizzes = [
  {
    id: "quiz-1",
    title: "Match the countries with their capitals",
    leftOptions: [
      { id: "1", text: "France" },
      { id: "2", text: "Japan" },
      { id: "3", text: "Canada" },
    ],
    rightOptions: [
      { id: "a", text: "Tokyo" },
      { id: "b", text: "Paris" },
      { id: "c", text: "Ottawa" },
    ],
    correctPairs: {
      "1": "b",
      "2": "a",
      "3": "c",
    } as Record<string, string>,
  },
  {
    id: "quiz-2",
    title: "Match the Thai words with their meanings",
    leftOptions: [
      { id: "1", text: "พูด (phûut)" },
      { id: "2", text: "เขียน (khĭan)" },
      { id: "3", text: "อ่าน (àan)" },
    ],
    rightOptions: [
      { id: "a", text: "စာဖတ်သည်" },
      { id: "b", text: "စကားပြောသည်" },
      { id: "c", text: "စာရေးသည်" },
    ],
    correctPairs: {
      "1": "b",
      "2": "c",
      "3": "a",
    },
  },
  {
    id: "quiz-3",
    title: "Match the colors with their translations",
    leftOptions: [
      { id: "1", text: "Red" },
      { id: "2", text: "Green" },
      { id: "3", text: "Blue" },
    ],
    rightOptions: [
      { id: "a", text: "အနီရောင်" },
      { id: "b", text: "အပြာရောင်" },
      { id: "c", text: "အစိမ်းရောင်" },
    ],
    correctPairs: {
      "1": "a",
      "2": "c",
      "3": "b",
    },
  },
];

const MultiMatchingQuiz = () => {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [locked, setLocked] = useState<Record<string, boolean>>({});
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const quiz = quizzes[currentQuizIndex];
  const isComplete = Object.keys(matches).length === quiz.leftOptions.length;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [currentQuizIndex]);

  const handleSelect = (side: "left" | "right", id: string) => {
    if (side === "left") {
      if (!locked[id]) setSelectedLeft(id);
    } else if (selectedLeft) {
      const correctMatch = quiz.correctPairs[selectedLeft] === id;

      if (correctMatch) {
        // ✅ correct match — lock both
        setMatches((prev) => ({ ...prev, [selectedLeft]: id }));
        setLocked((prev) => ({ ...prev, [selectedLeft]: true }));
        setSelectedLeft(null);
      } else {
        // ❌ incorrect match — allow retry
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
      router.push("/fill-blank");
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
              (Object.keys(matches).length / quiz.leftOptions.length) * 100
            }%`,
          }}
        />
      </View>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <VStack className="px-6">
          <Text bold size="2xl">
            Match Corresponding
          </Text>
          <Text medium className="text-gray-500 my-2">
            Match Corresponding description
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
            <Text medium size="xl" center className="mb-6">
              {quiz.title}
            </Text>

            <View className="flex-row items-center">
              {/* LEFT SIDE */}
              <FlatList
                data={quiz.leftOptions}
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
                data={quiz.rightOptions}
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

export default MultiMatchingQuiz;
