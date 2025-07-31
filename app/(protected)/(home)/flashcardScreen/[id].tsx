import {
  FlashCard as IFlashCard,
  FlashCardItem as IFlashCardItem,
} from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import FlashCardItem from "@/components/molecules/Lessons/FlashCardItem/FlashCardItem";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

type FlashCardScreenProps = {
  screenData?: IFlashCard[];
  onNext: () => void;
  nextScreenTitle: string;
  isLastScreen: boolean;
};

const FlashCard = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: FlashCardScreenProps) => {
  const currentDeck = screenData?.[0];

  const [isLessonFinish, setIsLessonFinish] = useState(false);
  const [cards, setCards] = useState<IFlashCardItem[]>(
    currentDeck?.items || []
  );

  useEffect(() => {
    const newDeck = screenData?.[0];
    setCards(newDeck?.items || []);
  }, [screenData]);

  const handleGotIt = () => {
    setCards((prev) => {
      const newCards = prev.slice(1);
      if (newCards.length === 0) {
        setIsLessonFinish(true);
      }
      return newCards;
    });
  };

  const handleTryLater = () => {
    setCards((prev) => {
      if (prev.length <= 1) return prev;
      const topCard = prev[0];
      const remainingCards = prev.slice(1);
      return [...remainingCards, topCard];
    });
  };

  const handleRestart = () => {
    setIsLessonFinish(false);
    setCards(currentDeck?.items || []);
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <DrawerMenu>
        <View className="flex-1 bg-slate-100">
          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
            }}
            showsVerticalScrollIndicator={false}
          >
            <View>
              <View className="pt-20 bg-white px-8">
                <Text
                  bold
                  size="3xl"
                  className={`${
                    isContainMyanmarTextAndIos(currentDeck?.title || "")
                      ? "pt-8"
                      : "pt-2"
                  }`}
                >
                  {currentDeck?.title || "Flashcard"}
                </Text>
                <Text className="pt-3 mb-4">{currentDeck?.desc || ""}</Text>
              </View>
              <View className="items-center mt-16">
                {isLessonFinish ? (
                  <View className="items-center justify-center mx-5 py-10 px-12 mb-10 rounded-2xl bg-white">
                    <Text bold size="3xl" className="text-center">
                      All done! 🎉
                    </Text>
                    <Text className="mt-5 text-center">
                      Continue to the next screen
                    </Text>
                    <Text className="text-center">
                      or go through the flashcards again.
                    </Text>
                    <View className="flex-row mt-5">
                      <Pressable
                        className="bg-slate-200 py-3 px-4 rounded-2xl mr-5"
                        onPress={handleRestart}
                      >
                        <Text size="lg" className="text-black">
                          Restart
                        </Text>
                      </Pressable>
                      <Pressable
                        className="bg-blue-500 py-3 px-4 rounded-2xl"
                        onPress={onNext}
                      >
                        <Text size="lg" className="text-white">
                          {isLastScreen ? "Finish Course" : "Continue"}
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                ) : (
                  <View className="w-full h-[450px] items-center justify-center mb-20">
                    {cards.map((card, index) => (
                      <FlashCardItem
                        key={card.id}
                        card={card}
                        index={index}
                        total={cards.length}
                        onGotIt={handleGotIt}
                        onTryLater={handleTryLater}
                      />
                    ))}
                  </View>
                )}
              </View>
            </View>
          </ScrollView>
          <LessonBottomBar
            onPressNext={onNext}
            title={nextScreenTitle}
            isLastScreen={isLastScreen}
            disableShadow
          />
        </View>
      </DrawerMenu>
    </GestureHandlerRootView>
  );
};

export default FlashCard;
