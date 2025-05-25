import { SeparateLine } from "@/components/atoms";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { shadows } from "@/constants/Shadows";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

interface PhraseCardProps {
  thai: string;
  roman: string;
  myanmar: string;
}

const phrases: PhraseCardProps[] = [
  {
    thai: "สวัสดีค่ะ",
    roman: "sà-wàt-dii khâ",
    myanmar: "မင်္ဂလာပါ ရှင်(အမျိုးသမီး)",
  },
  {
    thai: "สวัสดีครับ",
    roman: "sà-wàt-dii khráp",
    myanmar: "မင်္ဂလာပါခင်ဗျ (အမျိုးသား)",
  },
  {
    thai: "ฉัน",
    roman: "chǎn",
    myanmar: "ကျွန်မ/ကျွန်မ ကို (အမျိုးသမီး)",
  },
  {
    thai: "ดิฉัน",
    roman: "dì-chǎn",
    myanmar: "ကျွန်မ/ကျွန်မ ကို (အမျိုးသမီး၊ ပိုပြီး ယဉ်ကျေးသောအသုံး)",
  },
];

const PhraseCard = ({ thai, roman, myanmar }: PhraseCardProps) => (
  <View
    className="bg-white border border-slate-100 rounded-xl p-4"
    style={{ ...shadows.light }}
  >
    <View className="flex-row items-center justify-center">
      <View className="flex-1">
        <Text size="lg" center className="font-poppins-semibold mb-1">
          {thai}
        </Text>
        <Text size="xs" center className="font-poppins text-gray-600 mb-1">
          ({roman})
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

const VocabLesson = () => {
  return (
    <DrawerMenu>
      <VStack className="flex-1 pt-20 px-2">
        <Text center className="font-pyidaungsu-bold">
          အောက်ပါ ဝေါဟာရများကို ကျက်မှတ်ပါ
        </Text>
        <FlatList
          data={phrases}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => <PhraseCard {...item} />}
          ItemSeparatorComponent={SeparateLine}
          showsVerticalScrollIndicator={false}
          contentContainerClassName="p-4"
        />
      </VStack>
      <LessonBottomBar currentLessonid={14} />
    </DrawerMenu>
  );
};

export default VocabLesson;

const styles = StyleSheet.create({});
