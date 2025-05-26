import PageHeader from "@/components/atoms/Common/PageHeader/PageHeader";
import SafeScreen from "@/components/template/SafeScreen/SafeScreen";
import { Browser } from "@/icon/Home/home.icon";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Linking, Pressable } from "react-native";
import WebView from "react-native-webview";

const WebViewer = () => {
  const { url, customTitle } = useLocalSearchParams<{
    url: string;
    customTitle?: string;
  }>();
  const match = url.match(/^(?:https?:\/\/)?(?:www\.)?([^\\/\n?]+)/i);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setLoaded] = useState(false);

  return (
    <SafeScreen>
      <PageHeader
        title={customTitle || match![0]}
        leftCustomComponent={
          <Pressable
            className="w-10 h-10 items-center justify-center rounded-full active:opacity-70"
            onPress={() => {
              router.back();
            }}
          >
            <Ionicons
              name="chevron-back-outline"
              size={25}
              color={"#000"}
              className="rounded-full"
            />
          </Pressable>
        }
        rightCustomComponent={<OpenInBrowser url={url} />}
        hideUnderline
      />
      <WebView
        originWhitelist={["*"]}
        style={{
          flex: 1,
          backgroundColor: "#fff",
        }}
        startInLoadingState={true}
        source={{ uri: url }}
        onLoadProgress={({ nativeEvent }) => setProgress(nativeEvent.progress)}
        mediaPlaybackRequiresUserAction={true}
        mixedContentMode={"compatibility"}
        onLoadEnd={() => setLoaded(true)}
      />
    </SafeScreen>
  );
};

const OpenInBrowser = ({ url }: { url: string }) => {
  return (
    <Pressable
      onPress={() => Linking.openURL(url)}
      className="w-10 h-10 items-center justify-center rounded-full"
    >
      <Browser />
    </Pressable>
  );
};

export default WebViewer;
