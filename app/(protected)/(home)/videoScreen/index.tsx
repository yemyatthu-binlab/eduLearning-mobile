import { CourseDrawer } from "@/components/organisms";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { useFocusEffect } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import React, { useCallback, useState } from "react";
import { View } from "react-native";

const VideoScreen = () => {
  const [showDrawer, setShowDrawer] = useState(false);
  const player = useVideoPlayer(
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    (player) => {
      player.loop = true;
    }
  );

  useFocusEffect(
    useCallback(() => {
      player.play();
      return () => {
        player.pause();
      };
    }, [])
  );

  return (
    <DrawerMenu>
      <View className="flex-1  pt-32">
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
    </DrawerMenu>
  );
};

export default VideoScreen;
