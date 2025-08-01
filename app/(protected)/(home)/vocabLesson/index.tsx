import {
  IScreenNavProp,
  VocLessonList,
  VocLessonListItem,
} from "@/api/types/modules";
import { SeparateLine } from "@/components/atoms";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import AudioPlayer from "@/components/atoms/Lessons/AudioPlayer/AudioPlayer";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { shadows } from "@/constants/Shadows";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import React from "react";
import { FlatList, ScrollView, StyleSheet, View } from "react-native";

interface PhraseCardProps {
  thai: string;
  roman: string;
  myanmar: string;
}

const PhraseCard = ({
  english,
  myanmar,
  transliteration,
}: VocLessonListItem) => (
  <View
    className="bg-white border border-slate-100 rounded-xl p-4"
    style={{ ...shadows.light }}
  >
    <View className="flex-row items-center justify-center">
      <View className="flex-1">
        <Text size="lg" center className="font-poppins-semibold mb-1">
          {english}
        </Text>
        <Text size="xs" center className="font-poppins text-gray-600 mb-1">
          ({transliteration})
        </Text>
      </View>
      <Text center size="sm" className="flex-1 font-pyidaungsu text-gray-800">
        {myanmar}
      </Text>
    </View>
  </View>
);

const VocabLesson = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: {
  screenData?: VocLessonList[];
} & IScreenNavProp) => {
  const lesson = screenData?.[0];
  const phrases = lesson?.items || [];

  return (
    <DrawerMenu>
      <ScrollView
        className="flex-1 pt-20 px-2"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-4">
          <Text
            bold
            size="3xl"
            className={`${
              isContainMyanmarTextAndIos(lesson?.title || "") ? "pt-8" : "pt-2"
            }`}
          >
            {lesson?.title}
          </Text>
          <Text className="pt-3 font-pyidaungsu">
            {lesson?.desc || "No Description has been added.."}
          </Text>
          <AudioPlayer audioUri={lesson?.audioLink} />
        </View>
        <Text className="pt-3 font-pyidaungsu">{lesson?.desc}</Text>
        <FlatList
          data={phrases}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => <PhraseCard {...item} />}
          ItemSeparatorComponent={SeparateLine}
          showsVerticalScrollIndicator={false}
          contentContainerClassName="p-4"
        />
      </ScrollView>
      <LessonBottomBar
        onPressNext={onNext}
        title={nextScreenTitle}
        isLastScreen={isLastScreen}
        disableShadow
      />
    </DrawerMenu>
  );
};

export default VocabLesson;

const styles = StyleSheet.create({});
