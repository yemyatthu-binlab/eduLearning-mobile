import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import TapToRevealCard from "@/components/atoms/Courses/TapToRevealCard/TapToReveal";
import { TapToRevelItemData } from "@/components/dummy";
import TapToRevealModal from "@/components/organisms/Lessons/TapToRevealModal/TapToRevealModal";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { PlayIcon } from "@/icon/Home/home.icon";
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";
import React, { useState } from "react";
import { FlatList, TouchableOpacity, View } from "react-native";
import colors from "tailwindcss/colors";

const tapToRevealScreen = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const player = useAudioPlayer(
    "https://static.coassemble.com/uploads/unit/259982/tile/3884109/03049663d324b63c6a8e70df80104bd2f12ee7bd.mp3"
  );

  return (
    <DrawerMenu>
      <TouchableOpacity
        onPress={() => {
          setIsAudioPlaying(!isAudioPlaying);
          if (Math.floor(player.currentTime) == Math.floor(player.duration))
            player.seekTo(0);
          isAudioPlaying ? player.pause() : player.play();
        }}
        className="absolute z-10 top-[58] right-6 p-2 rounded-lg"
      >
        {!isAudioPlaying ? (
          <PlayIcon
            width={25}
            height={25}
            fill={isAudioPlaying ? colors.blue[500] : colors.slate[500]}
          />
        ) : (
          <Ionicons name="pause-outline" size={22} color={colors.blue[500]} />
        )}
      </TouchableOpacity>
      <View className="flex-1 pt-20">
        <View className="mx-8 mb-6">
          <Text bold size="3xl">
            Tap To Reveal
          </Text>

          <Text className="pt-3 font-pyidaungsu">
            Day - 1 မှာ နိုင်ငံလူမျိုးတွေနဲ့ ပတ်သတ်တဲ့ Vocabulary တွေကို
            လေ့လာရမှာဖြစ်ပါတယ်။
          </Text>
          <Text className="pt-3 mt-5 font-pyidaungsu">
            (စာသားများအပြည့်မမြင်ရပါက ပုံကို နှိပ်ကြည့်ပေးပါ)
          </Text>
        </View>
        <View className="bg-slate-50 flex-1">
          <FlatList
            data={TapToRevelItemData}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item, index }) => (
              <TapToRevealCard
                item={item}
                index={index}
                totalLength={TapToRevelItemData.length}
                onPress={() => {
                  setSelectedIndex(index);
                  setModalVisible(true);
                }}
              />
            )}
            numColumns={2}
            contentContainerStyle={{
              margin: 8,
            }}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
      <TapToRevealModal
        isVisible={modalVisible}
        onClose={() => setModalVisible(false)}
        initialIndex={selectedIndex}
      />
      <LessonBottomBar currentLessonid={0} disableShadow />
    </DrawerMenu>
  );
};

export default tapToRevealScreen;
