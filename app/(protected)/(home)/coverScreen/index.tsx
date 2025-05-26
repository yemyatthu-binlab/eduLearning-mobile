import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, ScrollView, View } from "react-native";

const CoverScreen = () => {
  return (
    <DrawerMenu>
      <View className="flex-1 pt-20">
        <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
          <View className="mx-8 mb-6">
            <Text bold size="3xl">
              Cover Screen
            </Text>
            <View className="mt-3 mb-2 flex-row">
              <Ionicons name="time-outline" size={22} />
              <Text bold size="lg" className="ml-3">
                2 h 30 m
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
                <ButtonText size="md">Start</ButtonText>
              </Button>
            </View>
            <Text className="pt-3 mb-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras
              tempus vulputate enim in elementum. Suspendisse ligula ex, rhoncus
              vel nibh cursus, venenatis ullamcorper ligula.
            </Text>
            <Image
              source={{
                uri: "https://cdn.coassemble.com/upload/11729/image/e830fade-2cb6-4659-9338-78588e1507e2.jpg",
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
