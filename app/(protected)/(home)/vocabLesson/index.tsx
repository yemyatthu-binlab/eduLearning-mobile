import {
  IScreenNavProp,
  VocLessonList,
  VocLessonListItem,
} from "@/api/types/modules";
import { SeparateLine } from "@/components/atoms";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { shadows } from "@/constants/Shadows";
import { PlayIcon } from "@/icon/Home/home.icon";
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";
import React, { useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import colors from "tailwindcss/colors";

interface PhraseCardProps {
  thai: string;
  roman: string;
  myanmar: string;
}

// const phrases: PhraseCardProps[] = [
//   {
//     thai: "สวัสดีค่ะ",
//     roman: "sà-wàt-dii khâ",
//     myanmar: "မင်္ဂလာပါ ရှင်(အမျိုးသမီး)",
//   },
//   {
//     thai: "สวัสดีครับ",
//     roman: "sà-wàt-dii khráp",
//     myanmar: "မင်္ဂလာပါခင်ဗျ (အမျိုးသား)",
//   },
//   {
//     thai: "ฉัน",
//     roman: "chǎn",
//     myanmar: "ကျွန်မ/ကျွန်မ ကို (အမျိုးသမီး)",
//   },
//   {
//     thai: "ดิฉัน",
//     roman: "dì-chǎn",
//     myanmar: "ကျွန်မ/ကျွန်မ ကို (အမျိုးသမီး၊ ပိုပြီး ယဉ်ကျေးသောအသုံး)",
//   },
// ];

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
      <View className="mx-3">
        <Ionicons name="volume-high" size={20} color="orange" />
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
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const lesson = screenData?.[0];
  const phrases = lesson?.items || [];

  const player = useAudioPlayer(lesson?.audioLink);

  const handlePlayPause = () => {
    if (!player) return;

    const isPlaying = !isAudioPlaying;
    setIsAudioPlaying(isPlaying);
    if (Math.floor(player.currentTime) === Math.floor(player.duration)) {
      player.seekTo(0);
    }
    isPlaying ? player.play() : player.pause();
  };

  return (
    <DrawerMenu>
      <View className="flex-1 pt-20 px-2">
        {/* <Text center className="font-pyidaungsu-bold">
          အောက်ပါ ဝေါဟာရများကို ကျက်မှတ်ပါ
        </Text> */}
        <TouchableOpacity
          onPress={handlePlayPause}
          className="absolute z-10 top-[58] right-6 p-2 rounded-lg"
        >
          {isAudioPlaying ? (
            <Ionicons name="pause-outline" size={22} color={colors.blue[500]} />
          ) : (
            <PlayIcon width={25} height={25} fill={colors.slate[500]} />
          )}
        </TouchableOpacity>
        <Text bold size="3xl">
          {lesson?.title}
        </Text>
        <Text className="pt-3 font-pyidaungsu">{lesson?.desc}</Text>
        <FlatList
          data={phrases}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => <PhraseCard {...item} />}
          ItemSeparatorComponent={SeparateLine}
          showsVerticalScrollIndicator={false}
          contentContainerClassName="p-4"
        />
      </View>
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
