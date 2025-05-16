import { CourseDrawer } from "@/components/organisms";
import SafeScreen from "@/components/template/SafeScreen/SafeScreen";
import { Icon, MenuIcon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { VideoView, useVideoPlayer } from "expo-video";
import React, { useState } from "react";
import { TouchableOpacity, View } from "react-native";

const VideoScreen = () => {
  const [showDrawer, setShowDrawer] = useState(false);
  const player = useVideoPlayer(
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    (player) => {
      player.loop = true;
      player.play();
    }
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
      <View className="flex-1  pt-16">
        <View className="mx-8 mb-6">
          <Text bold size="3xl">
            Video Screen
          </Text>

          <Text className="pt-3 font-pyidaungsu">
            Day 1 မှာ Verb to be Grammar အကြောင်းကို လေ့လာရမှာဖြစ်ပါတယ်။ Video
            ကို ကြည့်ရှုပြီးအသေးစိတ်လေ့လာပေးပါ။
          </Text>
          <View className="mt-10 ">
            <VideoView
              style={{
                width: "100%",
                height: 300,
                borderRadius: 15,
                backgroundColor: "#000",
              }}
              player={player}
              allowsFullscreen
              allowsPictureInPicture
            />
          </View>
        </View>
        {showDrawer && (
          <CourseDrawer
            isOpen={showDrawer}
            onClose={() => setShowDrawer(false)}
          />
        )}
      </View>
    </SafeScreen>
  );
};

export default VideoScreen;
