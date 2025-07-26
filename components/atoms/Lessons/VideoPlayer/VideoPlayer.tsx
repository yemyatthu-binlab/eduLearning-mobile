import { Text } from "@/components/ui/text";
import React, { memo } from "react";
import { View } from "react-native";
import { Vimeo } from "react-native-vimeo-iframe";
import { WebView } from "react-native-webview";

const extractVimeoId = (url: string): string | null => {
  const match = url.match(/vimeo\.com\/video\/(\d+)/);
  return match ? match[1] : null;
};

const extractYouTubeId = (url: string): string | null => {
  const regex =
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

const VideoPlayer = memo(
  ({ uri, isActive }: { uri: string; isActive: boolean }) => {
    const vimeoId = extractVimeoId(uri);
    const youtubeId = extractYouTubeId(uri);

    if (!isActive) {
      return (
        <View className="w-full h-[220px] rounded-2xl bg-black justify-center items-center" />
      );
    }

    if (vimeoId) {
      return (
        <View className="w-full h-[220px] rounded-2xl overflow-hidden bg-black">
          <Vimeo videoId={vimeoId} params="api=1&autoplay=0" />
        </View>
      );
    }

    if (youtubeId) {
      return (
        <View className="w-full h-[220px] rounded-2xl overflow-hidden bg-black">
          <WebView
            source={{
              uri: `https://www.youtube.com/embed/${youtubeId}?autoplay=0&controls=1`,
            }}
            style={{ flex: 1 }}
            allowsFullscreenVideo
          />
        </View>
      );
    }

    return (
      <View className="w-full h-[220px] rounded-2xl bg-black justify-center items-center">
        <Text className="text-white text-center">Invalid Video URL</Text>
      </View>
    );
  }
);

export default VideoPlayer;
