import TapToRevealCard from "@/components/atoms/Courses/TapToRevealCard/TapToReveal";
import { TapToRevelItemData } from "@/components/dummy";
import { CourseDrawer } from "@/components/organisms";
import TapToRevealModal from "@/components/organisms/Lessons/TapToRevealModal/TapToRevealModal";
import SafeScreen from "@/components/template/SafeScreen/SafeScreen";
import { Icon, MenuIcon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { PlayIcon } from "@/icon/Home/home.icon";
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";
import React, { useState } from "react";
import { FlatList, TouchableOpacity, View } from "react-native";
import colors from "tailwindcss/colors";

const tapToRevealScreen = () => {
  const [showDrawer, setShowDrawer] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const player = useAudioPlayer(
    "https://static.coassemble.com/uploads/unit/259982/tile/3884109/03049663d324b63c6a8e70df80104bd2f12ee7bd.mp3"
  );

  return (
    <SafeScreen>
      <TouchableOpacity
        onPress={() => {
          setShowDrawer(true);
        }}
        className="absolute z-10 top-14 left-6 bg-white shadow-2xl p-2 rounded-lg"
      >
        <Icon as={MenuIcon} size="xl" />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          setIsAudioPlaying(!isAudioPlaying);
          if (Math.floor(player.currentTime) == Math.floor(player.duration))
            player.seekTo(0);
          isAudioPlaying ? player.pause() : player.play();
        }}
        className="absolute z-10 top-14 right-6 p-2 rounded-lg"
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
      <View className="flex-1  pt-16">
        <View className="mx-8 mb-6">
          <Text bold size="3xl">
            Tap To Reveal
          </Text>

          <Text className="pt-3">
            Day - 1 မှာ နိုင်ငံလူမျိုးတွေနဲ့ ပတ်သတ်တဲ့ Vocabulary တွေကို
            လေ့လာရမှာဖြစ်ပါတယ်။
          </Text>
          <Text className="pt-3 mt-5">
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
                  console.log("index::", index);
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
      {showDrawer && (
        <CourseDrawer
          isOpen={showDrawer}
          onClose={() => setShowDrawer(false)}
        />
      )}
    </SafeScreen>
  );
};

export default tapToRevealScreen;
