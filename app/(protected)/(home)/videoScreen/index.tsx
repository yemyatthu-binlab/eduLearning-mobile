import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { useFocusEffect } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import React, { useCallback, useState } from "react";
import { View } from "react-native";

const VideoScreen = () => {
  const [showPlayer, setShowPlayer] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setTimeout(() => {
        setShowPlayer(true);
      }, 1200);
      return () => setShowPlayer(false);
    }, [])
  );

  return (
    <DrawerMenu>
      <View className="flex-1 pt-20">
        <View className="mx-8 mb-6">
          <Text bold size="3xl">
            Video Screen
          </Text>

          <Text className="pt-3 font-pyidaungsu">
            Day 1 မှာ Verb to be Grammar အကြောင်းကို လေ့လာရမှာဖြစ်ပါတယ်။ Video
            ကို ကြည့်ရှုပြီးအသေးစိတ်လေ့လာပေးပါ။
          </Text>
          <View className="mt-10 ">
            {showPlayer && (
              <VideoPlayerComponent uri="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" />
            )}
          </View>
        </View>
      </View>
      <LessonBottomBar currentLessonid={2} disableShadow />
    </DrawerMenu>
  );
};

const VideoPlayerComponent = ({ uri }: { uri: string }) => {
  const player = useVideoPlayer(uri, (player) => {
    player.loop = true;
  });

  useFocusEffect(
    useCallback(() => {
      player.play();
      return () => {
        try {
          player.pause();
        } catch (error) {}
      };
    }, [player])
  );

  return (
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
  );
};

export default VideoScreen;
