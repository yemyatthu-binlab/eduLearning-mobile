import { Cover } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, ScrollView, View } from "react-native";

const CoverScreen = ({
  screenData,
  isFinalLesson,
}: {
  screenData?: Cover[];
  isFinalLesson?: boolean;
}) => {
  const currentList = screenData?.[0];
  return (
    <DrawerMenu>
      <View className="flex-1 pt-20">
        <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
          <View className="mx-8 mb-6">
            <Text bold size="3xl">
              {currentList?.title}
            </Text>
            <View className="mt-3 mb-2 flex-row">
              <Ionicons name="time-outline" size={22} />
              <Text bold size="lg" className="ml-3">
                {currentList?.learningHours}h {currentList?.learningMinutes}m
              </Text>
            </View>
            <View className="flex-row mt-2">
              <Button
                size="xl"
                onPress={() => {
                  router.push({
                    pathname: "/slideshowScreen",
                  });
                }}
                className="flex-row rounded-md"
              >
                <ButtonText size="md">
                  {isFinalLesson ? "Finish" : "Start"}
                </ButtonText>
              </Button>
            </View>
            <Text className="pt-3 mb-2">{currentList?.desc}</Text>
            <Image
              source={{
                uri: currentList?.imageUrl,
              }}
              className="w-full h-[350] rounded-xl mt-5 bg-slate-50"
            />
          </View>
        </ScrollView>
      </View>
      <LessonBottomBar currentLessonid={4} disableShadow />
    </DrawerMenu>
  );
};

export default CoverScreen;
